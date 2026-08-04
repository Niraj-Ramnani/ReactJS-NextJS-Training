import "./UserInformation.css";
import useUserInformation from "./useUserInformation";

const UserInformation = () => {
  const {
    register,
    handleSubmit,
    onSubmit,
    errors,
    submittedUsers,
    firstNameInputRef,
  } = useUserInformation();

  return (
    <div className="form-container">
      <h1>User Information</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("firstName", {
            required: "First Name is required",
          })}
          ref={(element) => {
            register("firstName").ref(element);
            firstNameInputRef.current = element;
          }}
          placeholder="First Name"
        />

        {errors.firstName && (
          <p className="error-message">
            {errors.firstName.message}
          </p>
        )}

        <input
          {...register("lastName", {
            required: "Last Name is required",
          })}
          placeholder="Last Name"
        />

        {errors.lastName && (
          <p className="error-message">
            {errors.lastName.message}
          </p>
        )}

        <input
          {...register("email", {
            required: "Email is required",
          })}
          placeholder="Email"
        />

        {errors.email && (
          <p className="error-message">
            {errors.email.message}
          </p>
        )}

        <button type="submit">Submit</button>
      </form>

      {submittedUsers.length > 0 && (
        <div className="submitted-users">
          <h2>Submitted Users</h2>

          {submittedUsers.map((user, index) => (
            <div className="user-card" key={index}>
              <p>
                <strong>First Name:</strong> {user.firstName}
              </p>

              <p>
                <strong>Last Name:</strong> {user.lastName}
              </p>

              <p>
                <strong>Email:</strong> {user.email}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserInformation;