import "../styles/account.css";
import "../styles/common.css";

function AccountSettings() {
  return (
    <div className="mobile-container">
      {/* Header */}
      <div className="account-header">
        <h3>Account Settings</h3>
      </div>

      {/* Profile Card */}
      <div className="account-card">
        <div className="profile-row">
          <div className="avatar-wrapper">
            <img src="/profile_pic.png" alt="profile" />
            <span className="edit-icon">✎</span>
          </div>

          <div className="profile-info">
            <h4>Marry Doe</h4>
            <p>marry@gmail.com</p>
          </div>
        </div>

        <p className="desc">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat.
        </p>
      </div>

      <div className="divider"></div>
    </div>
  );
}

export default AccountSettings;
