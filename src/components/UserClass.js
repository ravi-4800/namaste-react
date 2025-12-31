import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
      count2: 2,
    };
    console.log("UserClass constructor");
  }

  componentDidMount() {
    console.log("UserClass componentDidMount");
  }

  render() {
    const { name, location } = this.props;
    const { count, count2 } = this.state;
    console.log("UserClass render");
    return (
      <div className="user-card">
        <h1>count: {count}</h1>
        <button
          onClick={() => {
            this.setState({
              count: count + 1,
            });
          }}
        >
          increase count
        </button>
        <h1>{name}</h1>
        <h3>{location}</h3>
        <h3>john@email.com</h3>
      </div>
    );
  }
}

export default UserClass;
