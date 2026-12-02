// import { useEffect, useState } from "react";
// import { getProfile, updateProfile } from "../services/profileService";

// function Profile() {
//   const [profile, setProfile] = useState({
//     first_name: "",
//     email: "",
//   });

//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadProfile = async () => {
//       try {
//         const data = await getProfile();
//         setProfile(data);
//       } catch (error) {
//         setMessage(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadProfile();
//   }, []);

//   const handleChange = (e) => {
//     setProfile({
//       ...profile,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const updated = await updateProfile({
//         first_name: profile.first_name,
//         email:profile.email,
//       });

//       setProfile(updated);
//       setMessage("Profile updated successfully!");
//     } catch (error) {
//       setMessage(error.message);
//     }
//   };

//   if (loading) return <h2>Loading profile...</h2>;

//   return (
//     <div className="profile-page">
//       <h1>My Profile</h1>

//       <form onSubmit={handleSubmit}>
//         <label>Full Name</label>
//         <input
//           name="first_name"
//           value={profile.first_name}
//           onChange={handleChange}
//           required
//         />

//         <label>Email</label>
//         {/* <input
//           value={profile.email}
//           disabled
//         /> */}
//         <input
//             name="email"
//             type="email"
//             value={profile.email}
//             onChange={handleChange}
//             required
//         />

//         <button type="submit">Update Profile</button>
//       </form>

//       {message && <p>{message}</p>}
//     </div>
//   );
// }

// export default Profile;






import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../services/profileService";
import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    first_name: "",
    email: "",
  });

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (error) {
        setMessage(error.message);
        setIsError(true);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setProfile((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setIsError(false);

    try {
      const updated = await updateProfile({
        first_name: profile.first_name,
        email: profile.email,
      });

      setProfile(updated);
      setMessage("Your profile has been updated successfully.");
    } catch (error) {
      setMessage(error.message);
      setIsError(true);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="profile-loading">Loading your profile...</div>;
  }

  const initial = profile.first_name?.trim()?.charAt(0) || "U";

  return (
    <main className="profile-page">
      <div className="profile-header">
        <span>MY ACCOUNT / PROFILE</span>
        <h1>My Profile</h1>
        <p>Manage your personal information and account details.</p>
      </div>

      <section className="profile-card">
        <div className="profile-banner"></div>

        <div className="profile-avatar">{initial}</div>

        <div className="profile-card-content">
          <h2>{profile.first_name || "Welcome"}</h2>
          <p>{profile.email}</p>

          <div className="profile-section-heading">
            <h3>Personal Information</h3>
            <p>Keep your account information up to date.</p>
          </div>

          {message && (
            <div className={`profile-message ${isError ? "error" : ""}`}>
              {message}
            </div>
          )}

          <form className="profile-form" onSubmit={handleSubmit}>
            <div>
              <label>Full Name</label>
              <input
                name="first_name"
                type="text"
                value={profile.first_name || ""}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <label>Email Address</label>
              <input
                name="email"
                type="email"
                value={profile.email || ""}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <button type="submit" disabled={saving}>
              {saving ? "Saving Changes..." : "Save Changes"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Profile;
