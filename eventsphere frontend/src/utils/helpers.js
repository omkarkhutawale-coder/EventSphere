export const formatCurrency = (amount) => {
    return `₹${Number(amount).toLocaleString("en-IN")}`;
};

export const capitalize = (text) => {
    if (!text) return "";

    return text.charAt(0).toUpperCase() + text.slice(1);
};

export const truncateText = (text, length = 80) => {

    if (!text) return "";

    if (text.length <= length) return text;

    return text.substring(0, length) + "...";

};