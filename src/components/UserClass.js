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
      <div className="border my-1 p-4">
        <div className="flex">
          <h1 className="font-extrabold">count: {count}</h1>
          <button
            className="bg-green-200 rounded-lg px-1 mx-2"
            onClick={() => {
              this.setState({
                count: count + 1,
              });
            }}
          >
            increase count
          </button>
        </div>
        <h2>{name}</h2>
        <Address country={location} />
        <h4>john@email.com</h4>
      </div>
    );
  }
}

export default UserClass;
