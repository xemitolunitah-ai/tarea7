const User=require('../models/userModel')

class UserService{
    

        async getAll(){
            const users=await User.find({})
            return users
        }

        async  filterById(){
            const users=await User.findOne({_id:id})
            return users
        }

        async create(data){
            const user = new User(data);
            return await user.save();
        }

        async update(id,data){
            return await User.findByIdAndUpdate({_id:id},data)
        }

        async delete (id){
            return await User.findByIdAndDelete({id:id},data)
        }

}

module.exports=UserService
