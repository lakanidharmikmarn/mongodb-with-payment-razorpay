import User from "../models/user.model.js";

export const createUser = async (payload) => {
    return await User.create(payload);
};

export const getUsers = async () => {
    return await User.find();
};

export const getUserById = async (id) => {
    return await User.findById(id);
};

export const updateUser = async (id, payload) => {
    return await User.findByIdAndUpdate(id, payload, {
        new: true,
    });
};

export const deleteUser = async (id) => {
    return await User.findByIdAndDelete(id);
};