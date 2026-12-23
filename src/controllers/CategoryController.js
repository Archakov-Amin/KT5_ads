import Category from "../models/Category.js";

class CategoryController {
    async Create(req, res) {
        try {
            const { name, slug } = req.body;
            if (!name) {
                return res.status(400).json({ message: "Заполните название категории" });
            }

            const existing = await Category.findOne({ name });
            if (existing) {
                return res.status(400).json({ message: "Такая категория уже существует" });
            }

            const category = await Category.create({ name, slug });

            res.status(201).json(category);
        } catch (err) {
            console.log("Ошибка при создании категории: " + err);
            return res.status(500).json({ message: "Ошибка при создании категории" });
        }
    }

    async GetAll(req, res) {
        try {
            const categories = await Category.find();
            res.status(200).json(categories);
        } catch (err) {
            console.log("Ошибка при получении категории: " + err);
            return res.status(500).json({ message: "Ошибка при получении категории" });
        }
    }

    async GetOne(req, res) {
        try {
            const { id } = req.params;
            const category = await Category.findById(id);

            if (!category) {
                return res.status(404).json({ message: "Такой категории не существует!" });
            }

            res.status(200).json(category);
        } catch (err) {
            console.log("Ошибка при получении категории: " + err);
            return res.status(500).json({ message: "Ошибка при получении категории" });
        }
    }

    async Update(req, res) {
        try {
            const { id } = req.params;
            const { name, slug } = req.body;

            const updatedCategory = await Category.findByIdAndUpdate(id, { name, slug }, { new: true });

            if (!updatedCategory) {
                return res.status(404).json({ message: "Такой категории не существует!" });
            }

            res.status(200).json(updatedCategory);
        } catch (err) {
            console.log("Ошибка при обновлении категории: " + err);
            return res.status(500).json({ message: "Ошибка при обновлении категории" });
        }
    }

    async Delete(req, res) {
        try {
            const { id } = req.params;
            const deletedCategory = await Category.findByIdAndDelete(id);

            if (!deletedCategory) {
                return res.status(404).json({ message: "Такой категории не существует!" });
            }

            res.status(200).json({ message: "Категория успешно удалена!" });
        } catch (err) {
            console.log("Ошибка при удалении категории: " + err);
            return res.status(500).json({ message: "Ошибка при удалении категории" });
        }
    }
};

export default new CategoryController();