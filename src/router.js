import express from 'express';
import multer from 'multer';
import * as shoes from './shoes.js';
import fs from 'node:fs/promises';
import path from 'node:path';

const router = express.Router();
const upload = multer({ dest: shoes.UPLOADS_FOLDER });


// Validate shoe fields on the server side
async function validateShoeData(body, file, isEdit = false, existingShoe = null) {
    const readText = (value) =>
        typeof value === 'string' ? value.trim() : '';

    const name = readText(body.name);
    const brand = readText(body.brand);
    const colour = readText(body.colour);
    const sport = readText(body.sport);
    const description = readText(body.description);

    const rawId = readText(body.shoeId);
    const rawPrice = readText(body.price);
    const rawStock = readText(body.stock);
    const rawSizes = readText(body.sizes);

    // Check required fields before converting numeric values
    if (
        !name || !brand || !colour || !sport || !description ||
        !rawId || !rawPrice || !rawStock || !rawSizes
    ) {
        return {
            error: 'Todos los campos obligatorios deben estar rellenos, incluida al menos una talla.'
        };
    }

    if (!/^[A-ZÁÉÍÓÚÜÑ]/.test(name)) {
        return {
            error: 'El nombre de la zapatilla debe comenzar por una letra mayúscula.'
        };
    }

    // Only accept positive integer identifiers
    const shoeId = Number(rawId);

    if (
        !/^\d+$/.test(rawId) ||
        !Number.isSafeInteger(shoeId) ||
        shoeId < 1
    ) {
        return {
            error: 'El identificador debe ser un número entero mayor que 0.'
        };
    }

    // Accept prices with up to two decimal places
    const price = Number(rawPrice);

    if (
        !/^\d+(?:\.\d{1,2})?$/.test(rawPrice) ||
        !Number.isFinite(price) ||
        price < 1 ||
        price > 5000
    ) {
        return {
            error: 'El precio debe estar entre 1 y 5000 € y tener como máximo dos decimales.'
        };
    }

    const stock = Number(rawStock);

    if (
        !/^\d+$/.test(rawStock) ||
        !Number.isSafeInteger(stock) ||
        stock < 0 ||
        stock > 10000
    ) {
        return {
            error: 'El stock debe ser un número entero entre 0 y 10000.'
        };
    }

    const allowedSports = ['Fútbol', 'Baloncesto', 'Running'];

    if (!allowedSports.includes(sport)) {
        return {
            error: 'El deporte seleccionado no es válido.'
        };
    }

    if (description.length < 10 || description.length > 500) {
        return {
            error: 'La descripción debe tener entre 10 y 500 caracteres.'
        };
    }

    // Validate every size instead of silently removing invalid values
    const sizeValues = rawSizes.split(',').map((value) => value.trim());

    const validSizes = sizeValues.every((value) => {
        const size = Number(value);

        return (
            /^\d+$/.test(value) &&
            Number.isInteger(size) &&
            size >= 38 &&
            size <= 46
        );
    });

    if (!validSizes) {
        return {
            error: 'Las tallas deben ser números enteros entre 38 y 46.'
        };
    }

    const sizes = [...new Set(sizeValues.map(Number))];

    if (!isEdit && !file) {
        return {
            error: 'Debes seleccionar una imagen para la nueva zapatilla.'
        };
    }

    // Check the declared file type
    if (file) {
        const allowedImageTypes = [
            'image/jpeg',
            'image/png',
            'image/webp',
            'image/gif'
        ];

        if (!allowedImageTypes.includes(file.mimetype)) {
            return {
                error: 'La imagen debe tener formato JPG, PNG, WEBP o GIF.'
            };
        }

        if (file.size === 0) {
            return {
                error: 'El archivo de imagen está vacío.'
            };
        }
    }

    const excludedId = isEdit ? existingShoe._id.toString() : null;

    const nameTaken = await shoes.isShoeNameTaken(name, excludedId);

    if (nameTaken) {
        return {
            error: 'Ya existe otra zapatilla registrada con ese nombre.'
        };
    }

    const idTaken = await shoes.isShoeIdTaken(shoeId, excludedId);

    if (idTaken) {
        return {
            error: 'Ya existe otra zapatilla registrada con ese ID.'
        };
    }

// Determine which image should be stored
let imageFilename = existingShoe?.imageFilename || null;

if (file) {
    imageFilename = file.filename;
} else if (isEdit && body.removeImage === 'true') {
    imageFilename = null;
}

    return {
        data: {
            shoeId,
            name,
            brand,
            price,
            sizes,
            colour,
            sport,
            stock,
            description,
            imageFilename
        }
    };
}

// Validate review fields on the server side
function validateReviewData(body) {
    const readText = (value) =>
        typeof value === 'string' ? value.trim() : '';

    const user = readText(body.user);
    const date = readText(body.date);
    const rawRating = typeof body.rating === 'number'
    ? String(body.rating)
    : readText(body.rating);
    const text = readText(body.text);

    if (!user || !date || !rawRating || !text) {
        return {
            error: 'Todos los campos de la reseña son obligatorios.'
        };
    }

    if (user.length < 2 || user.length > 50) {
        return {
            error: 'El nombre de usuario debe tener entre 2 y 50 caracteres.'
        };
    }

    // Require YYYY-MM-DD and an actual calendar date
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return {
            error: 'La fecha debe tener el formato año-mes-día.'
        };
    }

    const parsedDate = new Date(`${date}T00:00:00.000Z`);

    if (
        date.startsWith('0000-') ||
        Number.isNaN(parsedDate.getTime()) ||
        parsedDate.toISOString().slice(0, 10) !== date
    ) {
        return {
            error: 'La fecha introducida no existe.'
        };
    }

    const rating = Number(rawRating);

    if (
        !/^\d+$/.test(rawRating) ||
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 5
    ) {
        return {
            error: 'La puntuación debe ser un número entero entre 1 y 5.'
        };
    }

    if (text.length < 5 || text.length > 300) {
        return {
            error: 'El comentario de la reseña debe tener entre 5 y 300 caracteres.'
        };
    }

    return {
        data: {
            user,
            date,
            rating,
            text
        }
    };
}

// Remove an image from the uploads directory
async function deleteImageFile(filename) {
    if (!filename) return;

    const imagePath = path.join(
        shoes.UPLOADS_FOLDER,
        path.basename(filename)
    );

    try {
        await fs.unlink(imagePath);
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error('Error deleting image:', error);
        }
    }
}

// Shared AJAX handler for creating and editing a shoe

async function handleShoeSave(req, res, isEdit) {
    try {
        const shoeId = req.params.id;
        let existingShoe = null;

        if (isEdit) {
            existingShoe = await shoes.getShoe(shoeId);

            if (!existingShoe) {
                return res.status(404).json({
                    valid: false,
                    error: 'La zapatilla que intentas editar no existe.'
                });
            }
        }

        const validation = await validateShoeData(
            req.body, req.file, isEdit, existingShoe
        );

        if (validation.error) {
            return res.status(400).json({
                valid: false,
                error: validation.error
            });
        }

        if (isEdit) {
            const result = await shoes.updateShoe(
                shoeId, validation.data
            );

            if (result.matchedCount === 0) {
                return res.status(404).json({
                    valid: false,
                    error: 'No se ha encontrado la zapatilla.'
                });
            }

            // Delete the previous image if removed or replaced
            const oldImage = existingShoe.imageFilename;
            const newImage = validation.data.imageFilename;

            if (oldImage && oldImage !== newImage) {
                await deleteImageFile(oldImage);
            }

            return res.json({
                valid: true,
                redirectUrl: `/shoe/${shoeId}`
            });
        }

        const result = await shoes.addShoe({
            ...validation.data,
            reviews: []
        });

        return res.status(201).json({
            valid: true,
            redirectUrl: `/shoe/${result.insertedId}`
        });

    } catch (error) {
        console.error('Error saving shoe:', error);

        return res.status(500).json({
            valid: false,
            error: 'Ha ocurrido un error inesperado al guardar la zapatilla.'
        });
    }
}


// Shared helper to fetch a paginated and filtered list of shoes
async function fetchCatalogPage(reqQuery) {
    const query = typeof reqQuery.query === 'string' ? reqQuery.query.trim() : '';
    const sport = typeof reqQuery.sport === 'string' ? reqQuery.sport.trim() : '';
    const page = Math.max(1, parseInt(reqQuery.page, 10) || 1);
    const limit = 6;

    const { items, total } = await shoes.getShoes(query, sport, page, limit);
    const totalPages = Math.max(1, Math.ceil(total / limit));

    return { items, query, sport, page, totalPages };
}

// Main route: initial catalog page (first 6 items)
router.get('/', async (req, res) => {
    const { items, query, sport, page, totalPages } = await fetchCatalogPage(req.query);

    res.render('index', {
        shoes: items,
        query,
        sport,
        currentPage: page,
        totalPages
    });
});

// AJAX route: returns HTML fragment with the next batch of shoe cards
router.get('/shoes', async (req, res) => {
    const { items } = await fetchCatalogPage(req.query);
    res.render('shoeCards', { shoes: items });
});

// AJAX route: check whether a shoe name is already taken
router.get('/shoes/check-name', async (req, res) => {
    try {
        const name = typeof req.query.name === 'string' ? req.query.name.trim() : '';
        const excludeId = typeof req.query.excludeId === 'string' ? req.query.excludeId.trim() : null;

        if (!name) {
            return res.json({
                available: false,
                message: 'El nombre de la zapatilla es obligatorio.'
            });
        }

        const taken = await shoes.isShoeNameTaken(name, excludeId || null);
        return res.json({
            available: !taken,
            message: taken ? 'Ya existe otra zapatilla registrada con ese nombre.' : ''
        });
    } catch {
        return res.status(500).json({
            available: false,
            message: 'No se pudo comprobar la disponibilidad del nombre.'
        });
    }
});

// AJAX route: check whether a numeric shoeId is already taken
router.get('/shoes/check-id', async (req, res) => {
    try {
        const rawId = typeof req.query.shoeId === 'string' ? req.query.shoeId.trim() : '';
        const excludeId = typeof req.query.excludeId === 'string' ? req.query.excludeId.trim() : null;
        const shoeId = Number(rawId);

        if (!/^\d+$/.test(rawId) || !Number.isSafeInteger(shoeId) || shoeId < 1) {
            return res.json({
                available: false,
                message: 'El identificador debe ser un número entero mayor que 0.'
            });
        }

        const taken = await shoes.isShoeIdTaken(shoeId, excludeId || null);
        return res.json({
            available: !taken,
            message: taken ? 'Ya existe otra zapatilla registrada con ese ID.' : ''
        });
    } catch {
        return res.status(500).json({
            available: false,
            message: 'No se pudo comprobar la disponibilidad del ID.'
        });
    }
});

// Create shoe form
router.get('/shoe/new', (req, res) => {
    res.render('shoeForm', {
        formTitle: 'Añadir nueva zapatilla',
        action: '/shoe/new',
        cancelUrl: '/',
        isNew: true,
        shoe: {}
    });
});

// Process new shoe creation
router.post('/shoe/new', upload.single('image'), async (req, res) => {
    await handleShoeSave(req, res, false);
});

// Shoe detail page
router.get('/shoe/:id', async (req, res) => {
    const shoe = await shoes.getShoe(req.params.id);
    if (!shoe) {
        return res.status(404).render('error', {
            message: 'No se ha encontrado la zapatilla solicitada.',
            backUrl: '/'
        });
    }
    res.render('producto', { shoe });
});

// Delete shoe via AJAX
router.post('/shoe/:id/delete', async (req, res) => {
    try {
        const deleted = await shoes.deleteShoe(req.params.id);
        if (!deleted) {
            return res.status(404).json({
                valid: false,
                error: 'No se pudo eliminar la zapatilla porque no existe.'
            });
        }
        return res.json({
            valid: true,
            redirectUrl: '/'
        });
    } catch {
        return res.status(400).json({
            valid: false,
            error: 'No se pudo eliminar la zapatilla solicitada.'
        });
    }
});

// Edit shoe form (reusing shoeForm.html)
router.get('/shoe/:id/edit', async (req, res) => {
    const shoe = await shoes.getShoe(req.params.id);
    if (!shoe) {
        return res.status(404).render('error', {
            message: 'No se ha encontrado la zapatilla que intentas editar.',
            backUrl: '/'
        });
    }

    shoe.sizesString = Array.isArray(shoe.sizes) ? shoe.sizes.join(',') : '';

    res.render('shoeForm', {
        formTitle: 'Editar zapatilla',
        action: `/shoe/${shoe._id}/edit`,
        cancelUrl: `/shoe/${shoe._id}`,
        shoe,
        isFootball: shoe.sport === 'Fútbol',
        isBasketball: shoe.sport === 'Baloncesto',
        isRunning: shoe.sport === 'Running'
    });
});

// Process shoe edit (independent route, outside GET)
router.post('/shoe/:id/edit', upload.single('image'), async (req, res) => {
    await handleShoeSave(req, res, true);
});

// Create review via AJAX (secondary entity)
router.post('/shoe/:id/review/new', async (req, res) => {
    try {
        const shoeId = req.params.id;
        const shoe = await shoes.getShoe(shoeId);
        if (!shoe) {
            return res.status(404).json({
                valid: false,
                error: 'La zapatilla asociada no existe.'
            });
        }

        const validation = validateReviewData(req.body);
        if (validation.error) {
            return res.status(400).json({
                valid: false,
                error: validation.error
            });
        }

        const createdReview = await shoes.addReview(shoeId, validation.data);
        return res.status(201).json({
            valid: true,
            review: createdReview
        });
    } catch {
        return res.status(400).json({
            valid: false,
            error: 'Error al guardar la reseña.'
        });
    }
});

// Delete review via AJAX
router.post('/shoe/:id/review/:reviewId/delete', async (req, res) => {
    try {
        const { id: shoeId, reviewId } = req.params;
        const result = await shoes.deleteReview(shoeId, reviewId);
        if (!result || result.modifiedCount === 0) {
            return res.status(404).json({
                valid: false,
                error: 'No se ha encontrado la reseña que intentas borrar.'
            });
        }
        return res.json({ valid: true });
    } catch {
        return res.status(400).json({
            valid: false,
            error: 'No se pudo eliminar la reseña.'
        });
    }
});

// Process inline review edit via AJAX
router.post('/shoe/:id/review/:reviewId/edit', async (req, res) => {
    try {
        const { id: shoeId, reviewId } = req.params;
        const validation = validateReviewData(req.body);
        if (validation.error) {
            return res.status(400).json({
                valid: false,
                error: validation.error
            });
        }

        const result = await shoes.updateReview(shoeId, reviewId, validation.data);
        if (!result || result.matchedCount === 0) {
            return res.status(404).json({
                valid: false,
                error: 'No se ha encontrado la reseña solicitada.'
            });
        }

        return res.json({
            valid: true,
            review: {
                _id: reviewId,
                ...validation.data
            }
        });
    } catch {
        return res.status(400).json({
            valid: false,
            error: 'Error al actualizar la reseña.'
        });
    }
});

export default router;