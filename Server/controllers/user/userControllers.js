import userModel from "../../models/userModel.js";

const userControllers = {

    //GET /api/user-details
    getUserDetails: (req, res) => {
        try {
            res.status(200).json({
                success: true,
                user: req.user,
            });
        } catch (error) {
            res.status(400).json({message: 'fetching user failed'});
        }
    },

    //PUT /user-details
    updateUserDetails: async (req, res) => {
    try {
      const { name, email, contact } = req.body;
      const updatedData = { name, email, contact };

      if (req.file) {
        updatedData.image = req.file.filename;
      }

      const user = await userModel.findById(req.user._id);

      if(user.email !== email){
        const exist = await userModel.findOne({email});
        if(exist){
          return res.status(400).json({message: 'a user with that email already exists'});
        }
      }

      const updatedUser = await userModel.findByIdAndUpdate(req.user._id, updatedData, { new: true }).select('-password');

      res.status(200).json({
        success: true,
        message: 'User updated successfully',
        user: updatedUser,
      });
    } catch (error) {
      res.status(400).json({ message: 'Failed to update user', error: error.message });
    }
  }
}

export default userControllers;