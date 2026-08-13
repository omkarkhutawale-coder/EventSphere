import { useEffect, useState } from "react";
import CategoryService from "../services/CategoryService";

const useCategories = () => {

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadCategories();

    }, []);

    const loadCategories = async () => {

        try {

            const data = await CategoryService.getAllCategories();

            setCategories(data);

        }
        catch (err) {

            console.log(err);

        }
        finally {

            setLoading(false);

        }

    };

    return {

        categories,
        loading

    };

};

export default useCategories;