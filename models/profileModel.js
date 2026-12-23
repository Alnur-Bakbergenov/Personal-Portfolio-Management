let profiles = [];

let nextId = 1;

// Get all profiles 
const getAllProfiles = () => {
    return profiles;
}

// Get profile by ID 
const getProfileById = (id) => {
    return profiles.find(profile => profile.id === Number(id));
}

// Create a new profile
const createProfile = (profileData) => {
    const newProfile = {
        ...profileData,
        id: nextId++
    };

    profiles.push(newProfile);

    return newProfile;
};

// Update an existing profile
const updateProfile = (id, profileData) => {
    const index = profiles.findIndex(
        profile => profile.id === Number(id)
    );

    if (index === -1){
        return null;
    }

    profiles[index] = {
        ...profiles[index],
        ...profileData,
        id: Number(id)
    };

    return profiles[index];
};

// Delete a profile
const deleteProfile = (id) => {
    const index = profiles.findIndex(
        profile => profile.id === Number(id)
    );

    if (index === -1) {
        return null
    }

    return profiles.splice(index, 1)[0];
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};
