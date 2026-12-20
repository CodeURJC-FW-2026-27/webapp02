import fs from 'node:fs/promises';
import { ObjectId } from 'mongodb';
import * as shoes from './shoes.js';

const UPLOADS_FOLDER = './uploads';
const DATA_FOLDER = './data';
const dataFile = 'data.json';

// Ensure the uploads directory exists
await fs.mkdir(UPLOADS_FOLDER, { recursive: true });

// Check how many shoes are already stored in the database
const count = await shoes.countShoes();

if (count === 0) {
    const dataString = await fs.readFile(DATA_FOLDER + '/' + dataFile, 'utf8');
    const initialShoes = JSON.parse(dataString);

    // Copy example images during initial data loading
    await fs.cp(DATA_FOLDER + '/images', UPLOADS_FOLDER, { recursive: true });

    for (const shoe of initialShoes) {
        if (Array.isArray(shoe.reviews)) {
            shoe.reviews = shoe.reviews.map((review) => ({
                _id: new ObjectId(),
                ...review
            }));
        } else {
            shoe.reviews = [];
        }

        await shoes.addShoe(shoe);
    }

    console.log('Demo data loaded');
}

// Ensure all existing reviews have an ObjectId
await shoes.ensureReviewIds();
