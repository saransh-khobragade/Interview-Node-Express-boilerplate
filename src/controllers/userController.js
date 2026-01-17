import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../services/userServices.js";

const getUsersController = async (_req, res) => {
  const users = await getUsers();
  res.json(users);
};

const getUserByIdController = async (req, res) => {
  try {
    const user = await getUserById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(404).json({ message: "User not found" });
  }
};

const createUserController = async (req, res) => {
  const newUser = await createUser(req.body);
  res.status(201).json(newUser);
};

const updateUserController = async (req, res) => {
  try {
    const user = await updateUser(req.params.id, req.body);
    res.json(user);
  } catch (err) {
    res.status(404).json({ message: "User not found" });
  }
};

const deleteUserController = async (req, res) => {
  try {
    const result = await deleteUser(req.params.id);
    res.json({ result });
  } catch (err) {
    res.status(404).json({ message: "User not found" });
  }
};

export { getUsersController, getUserByIdController, createUserController, updateUserController, deleteUserController };
