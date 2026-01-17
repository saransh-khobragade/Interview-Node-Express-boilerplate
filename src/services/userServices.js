const users = []

const getUsers = async () => {
  return users
};

const getUserById = async (id) => {
  const userId = parseInt(id);
  return users.find(x=>x.id === userId);
};

const createUser = async (user) => {
  return users.push({id:users.length+1,...user})
};

const updateUser = async (id, payload) => {
  const userId = parseInt(id);
  const index = users.find(x=>x.id === userId);
  
  return users[index] = payload
};

const deleteUser = async (id) => {
  const userId = parseInt(id);
  const index = users.find(x=>x.id === userId);
  
  return users.splice(index,1);
};

export { getUsers, getUserById, createUser, updateUser, deleteUser };
