import React from "react";
import Address from "./Address";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
      count2: 2,
    };
    console.log(this.props.name + " UserClass constructor");
  }

  componentDidMount() {
    console.log(this.props.name + " UserClass componentDidMount");
  }

  render() {
    const { name, location } = this.props;
    const { count, count2 } = this.state;
    console.log(name + " UserClass render");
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
        <h2>{name}</h2>
        <Address country={location} />
        <h4>john@email.com</h4>
      </div>
    );
  }
}

export default UserClass;
