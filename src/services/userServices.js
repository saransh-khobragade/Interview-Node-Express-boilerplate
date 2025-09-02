const users = [];

const getUsers = () => {
  return users;
};

const getUserById = (id) => {
  return users.find((x) => x.id === parseInt(id));
};

const createUser = (user) => {
  const newUser = { id: users.length + 1, ...user };
  users.push(newUser);
  return newUser;
};

const updateUser = (id,payload) => {
  const index = users.findIndex((x) => x.id === parseInt(id));
  if (index !== -1) {
    users[index] = { id: parseInt(id), ...payload };
    return users[index];
  } else {
    throw new Error("User not found");
  }
};

const deleteUser = (id) => {
  const index = users.findIndex((u) => u.id === parseInt(id));
  if (index !== -1) {
    users.splice(index, 1);
    return true;
  } else {
    throw new Error("User not found");
  }
};

export { getUsers, getUserById, createUser, updateUser, deleteUser };
