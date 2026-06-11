const User = require("../models/user");

const saveProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.userId;
    const { name, rollNumber, class: userClass, department, teacher, phoneNumber } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated.",
      });
    }

    if (!name || !rollNumber || !userClass || !department || !teacher || !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: "All fields are required: name, rollNumber, class, department, teacher, phoneNumber.",
      });
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneNumber.replace(/[^\d]/g, ""))) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be 10 digits.",
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      {
        name: name.trim(),
        rollNumber: rollNumber.trim(),
        class: userClass.trim(),
        department: department.trim(),
        teacher: teacher.trim(),
        phoneNumber: phoneNumber.trim(),
      },
      { returnDocument: "after", runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile saved successfully.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber,
        class: user.class,
        department: user.department,
        teacher: user.teacher,
        phoneNumber: user.phoneNumber,
      },
    });
  } catch (err) {
    console.error("Profile save failed:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to save profile. Please try again.",
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.userId;
    const { name, rollNumber, class: userClass, department, teacher, phoneNumber } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated.",
      });
    }

    const updates = {};

    if (name !== undefined) updates.name = name.trim();
    if (rollNumber !== undefined) updates.rollNumber = rollNumber.trim();
    if (userClass !== undefined) updates.class = userClass.trim();
    if (department !== undefined) updates.department = department.trim();
    if (teacher !== undefined) updates.teacher = teacher.trim();
    if (phoneNumber !== undefined) updates.phoneNumber = phoneNumber.trim();

    if (updates.phoneNumber) {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(updates.phoneNumber.replace(/[^\d]/g, ""))) {
        return res.status(400).json({
          success: false,
          message: "Phone number must be 10 digits.",
        });
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update the profile.",
      });
    }

    const user = await User.findOneAndUpdate(
      { _id: userId },
      { $set: updates },
      { returnDocument: "after", runValidators: true }
    ).select("name email rollNumber class department teacher phoneNumber createdAt updatedAt");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber,
        class: user.class,
        department: user.department,
        teacher: user.teacher,
        phoneNumber: user.phoneNumber,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (err) {
    console.error("Profile update failed:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to update profile. Please try again.",
    });
  }
};

const getProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated.",
      });
    }

    const user = await User.findById(userId).select(
      "name email rollNumber class department teacher phoneNumber createdAt updatedAt"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile retrieved successfully.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber,
        class: user.class,
        department: user.department,
        teacher: user.teacher,
        phoneNumber: user.phoneNumber,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (err) {
    console.error("Profile retrieval failed:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve profile. Please try again.",
    });
  }
};

const deleteProfile = async (req, res) => {
  try {
    const userId = req.user?.id || req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated.",
      });
    }

    const deletedProfile = await User.findOneAndDelete({ _id: userId });

    if (!deletedProfile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile deleted successfully.",
      data: {
        id: deletedProfile._id,
        name: deletedProfile.name,
        email: deletedProfile.email,
      },
    });
  } catch (err) {
    console.error("Profile deletion failed:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to delete profile. Please try again.",
    });
  }
};

module.exports = {
  saveProfile,
  updateProfile,
  getProfile,
  deleteProfile,
};
