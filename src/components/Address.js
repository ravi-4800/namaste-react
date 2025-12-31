import { Component } from "react";

class Address extends Component {
  constructor(props) {
    super(props);

    console.log(this.props.country + " Address constructor");
  }

  componentDidMount() {
    console.log(this.props.country + " Address componentDidMount");
  }

  render() {
    const { country } = this.props;
    console.log(this.props.country + " Address render");
    return (
      <div className="address-card">
        <h3>Country: {country}</h3>
      </div>
    );
  }
}

export default Address;
