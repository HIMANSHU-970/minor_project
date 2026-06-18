import { useState, useEffect } from "react";

function Profile() {
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const profileKey = `profile_${user.email}`;

  const [isEditing, setIsEditing] = useState(false);

  const [profilePic, setProfilePic] = useState(
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  );

  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    const savedProfile =
      JSON.parse(localStorage.getItem(profileKey));

    if (savedProfile) {
      setPhone(savedProfile.phone || "");
      setAddress(savedProfile.address || "");
      setBio(savedProfile.bio || "");

      if (savedProfile.profilePic) {
        setProfilePic(savedProfile.profilePic);
      }
    }
  }, [profileKey]);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfilePic(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    const profileData = {
      phone,
      address,
      bio,
      profilePic,
    };

    localStorage.setItem(
      profileKey,
      JSON.stringify(profileData)
    );

    setIsEditing(false);

    alert("Profile Updated Successfully");
  };

  return (
    <div className="profile-page">
      <div className="profile-container">

        <div className="left-profile">

          <img
            src={profilePic}
            alt="profile"
            className="profile-img"
          />

          <input
            type="file"
            onChange={handleImage}
            disabled={!isEditing}
          />

          <h2>{user?.name}</h2>

          <h3>Bio</h3>

          <textarea
            placeholder="Write about yourself..."
            value={bio}
            disabled={!isEditing}
            onChange={(e) =>
              setBio(e.target.value)
            }
          />

        </div>

        <div className="right-profile">

          <h1>
            Welcome, {user?.name}
          </h1>

          <div className="profile-box">
            <label>Username</label>

            <input
              type="text"
              value={user?.name || ""}
              disabled
            />
          </div>

          <div className="profile-box">
            <label>User ID</label>

            <input
              type="text"
              value={user?.id || ""}
              disabled
            />
          </div>

          <div className="profile-box">
            <label>Email</label>

            <input
              type="email"
              value={user?.email || ""}
              disabled
            />
          </div>

          <div className="profile-box">
            <label>Contact Number</label>

            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              disabled={!isEditing}
              onChange={(e) =>
                setPhone(e.target.value)
              }
            />
          </div>

          <div className="profile-box">
            <label>Address</label>

            <input
              type="text"
              placeholder="Enter address"
              value={address}
              disabled={!isEditing}
              onChange={(e) =>
                setAddress(e.target.value)
              }
            />
          </div>

          <div className="profile-box">
            <label>Member Since</label>

            <input
              type="text"
              value={new Date().toLocaleDateString()}
              disabled
            />
          </div>

          <div className="btn-group">

            <button
              className="edit-btn"
              onClick={() =>
                setIsEditing(!isEditing)
              }
            >
              {isEditing
                ? "Cancel"
                : "Edit Profile"}
            </button>

            {isEditing && (
              <button
                className="save-btn"
                onClick={saveProfile}
              >
                Save Profile
              </button>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;