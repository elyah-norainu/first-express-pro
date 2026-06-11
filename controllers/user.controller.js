class UserController{
    async getUser(req, res){
        const users = await UserService.Listening()
        res.json(users);
    }
}

const userController = new UserController();
export default userController;