class UserService{
    static users = [
        {
            id: 1,
            name: "Elyah Mickaël",
            email : "elyah@gmail.com"
        },
        {
            id: 2,
            name: "bebe",
            email : "bebe@gmail.com"
        },
        {
            id: 3,
            name: "baba",
            email : "baba@gmail.com"
        },
        {
            id: 4,
            name: "bobo",
            email : "bobo@gmail.com"
        }
    ];
    async listUsers(){
        return users;
    }
}
const userService = new UserService();
export default userService;