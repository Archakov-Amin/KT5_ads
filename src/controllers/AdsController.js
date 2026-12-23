import Ads from "../models/Ads.js";
import fileService from "../services/fileService.js";

class AdsController {
    async GetAll(req, res) {
        try {
            const ads = await Ads.find();
            res.status(200).json(ads);
        } catch (err) {
            res.status(400).json("Ошибка при получении объявлений: " + err.message)
        }
    }

    async GetOne(req, res) {
        try {
            const { id } = req.params;
            const ads = await Ads.findById(id);
            res.status(200).json(ads);
        } catch (err) {
            res.status(400).json("Ошибка при получении объявления: " + err.message)
        }
    }

    async Create(req, res) {
        try {
            let filesPath = [];

            if (req.files && req.files.images) {
                const files = Array.isArray(req.files.images) ? req.files.images : [req.files.images];

                for (const file of files) {
                    const checkFile = await fileService.saveFile(file);

                    if (!checkFile) {
                        return res.send("Ошибка при добавлении файлов: " + checkFile)
                    }

                    filesPath.push(checkFile);
                }
            }

            const { title, description, price, city, category } = req.body;
            const ads = await Ads.create({
                title, description, price, city, category, images: filesPath, 
                author: { id: req.user._id, firstName: req.user.firstName, lastName: req.user.lastName }
            });

            res.status(200).json(ads);
        } catch (err) {
            res.status(400).json("Ошибка при создании объявления: " + err.message)
        }
    }

    async Update(req, res) {
        try {
            const { id } = req.params;
            const { title, description, price, city, category } = req.body;

            const updatedAds = await Ads.findByIdAndUpdate(id, {
                title, description, price, city, category
            }, { new: true });

            if (!updatedAds) {
                return res.status(404).json("Такого объявления не существует!");
            }

            res.status(200).json(updatedAds);
        } catch (err) {
            res.status(400).json("Ошибка при обновлении объявления: " + err.message);
        }
    }

    async Delete(req, res) {
        try {
            const { id } = req.params;
            const deletedAds = await Ads.findByIdAndDelete(id);

            if (!deletedAds) {
                return res.status(404).json("Такого объявления не существует!");
            }

            res.status(200).json("Объявление успешно удалёно!");
        } catch (err) {
            res.status(400).json("Ошибка при удалении объявления: " + err.message);
        }
    }
}

export default new AdsController();