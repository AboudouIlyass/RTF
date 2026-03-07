// this functionn to see if the data of the user in register is valid
export function validateUserInfos(user) {
  if (!user.Nickname?.length || !user.Birthday?.length || !user.Gender?.length || !user.Firstname?.length || !user.Lastname?.length || !user.Email?.length || !user.Password?.length || !user.VerifyPassword?.length) return "all feilds are required";
  if (user.Password !== user.VerifyPassword) return "Passwords unmached";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(user.Birthday)) return "invalid date format";

  let birthMs = Date.parse(user.Birthday + "T00:00:00Z");
  if (Number.isNaN(birthMs)) return "invalid date format";

  let now = Date.now();
  let max = now - (60 * 60 * 24 * 365.25 * 200 * 1000);
  let legal = now - (60 * 60 * 24 * 365.25 * 15 * 1000);
  if (birthMs > legal || birthMs < max) return "you're not allowed to use this website";
  if (user.Gender !== "Male" && user.Gender !== "Female" && user.Gender !== "Other") return "invalid gender";



  switch (true) {
    case !/^[a-zA-Z0-9_]+$/.test(user.Nickname):
      return "invalid nickname format";
    case user.Nickname.length > 20:
      return "nickname too large";
    case user.Nickname.length < 4:
      return "nickname too small";

    case !/^[a-zA-Z_]+$/.test(user.Firstname):
      return "invalid firstname format";
    case user.Firstname.length > 20:
      return "firstname too large";
    case user.Firstname.length < 4:
      return "firstname too small";

    case !/^[a-zA-Z_]+$/.test(user.Lastname):
      return "invalid lastname format";
    case user.Lastname.length > 20:
      return "lastname too large";
    case user.Lastname.length < 4:
      return "lastname too small";

    case !/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(user.Email):
      return "invalid email format";
    case user.Email.length > 60:
      return "email too large";
    case user.Email.length < 8:
      return "email too small";

    case user.Password.length > 60:
      return "password too large";
    case user.Password.length < 8:
      return "password too small";
  }
  return null;
}
