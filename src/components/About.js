import User from "./User";
import UserClass from "./UserClass";

const About = () => {
  return (
    <div>
      <h1>About</h1>
      <h2>This is Namaste React series</h2>
      <User name="John Doe (function)" location="Canada (function)" />
      <UserClass name="John Doe (class)" location="Canada (class)" />
    </div>
  );
};

export default About;
