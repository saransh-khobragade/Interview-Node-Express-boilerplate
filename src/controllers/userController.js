import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../services/userServices.js";

const getUsersController = (_req, res) => {
  const users = getUsers();
  res.json(users);
};

const getUserByIdController = (req, res) => {
  try {
    const user = getUserById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(404).json({ message: "User not found" });
  }
};

const createUserController = (req, res) => {
  const newUser = createUser(req.body);
  res.status(201).json(newUser);
};

const updateUserController = (req, res) => {
  try {
    const user = updateUser(req.params.id, req.body);
    res.json(user);
  } catch (err) {
    res.status(404).json({ message: "User not found" });
  }
};

const deleteUserController = (req, res) => {
  try {
    const result = deleteUser(req.params.id);
    res.json({ result });
  } catch (err) {
    res.status(404).json({ message: "User not found" });
  }
};

export { getUsersController, getUserByIdController, createUserController, updateUserController, deleteUserController };
