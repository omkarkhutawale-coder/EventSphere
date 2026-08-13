export const isEmail = (email) => {

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

};

export const isPhone = (phone) => {

    const pattern = /^[6-9]\d{9}$/;

    return pattern.test(phone);

};

export const isPassword = (password) => {

    return password.length >= 6;

};