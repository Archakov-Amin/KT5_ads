import mongoose from "mongoose";

const adsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Укажите название объявления!"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Укажите описание объявления!"],
        trim: true
    },
    price: {
        type: Number,
        required: [true, "Укажите цену в объявлении!"],
        min: [0, "Цена не может быть отрицательной!"]
    },
    city: {
        type: String,
        required: [true, "Укажите город в объявлении!"],
        trim: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    },
    images: {
        type: [String],
        default: []
    },

    author: {
        type: Object,
        ref: "User",
        required: true
    }
});

export default mongoose.model("Ads", adsSchema);