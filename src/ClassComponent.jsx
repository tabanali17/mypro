import React, { Component } from "react";

class ClassComponent extends Component {
  constructor() {
    super();

    this.state = {
      count: 0,
    };
  }

  handleLike = () => {
    this.setState(
      (prevState) => ({
        count: prevState.count + 1,
      }),
      () => {
        // Console mein print hoga
        console.log("Like Count:", this.state.count);
      }
    );
  };

  render() {
    return (
      <div
        className="container mt-5 p-4 shadow rounded bg-white"
        style={{ maxWidth: "500px" }}
      >
        <h1>Like</h1>

        <h2>{this.state.count}</h2>

        <button
          className="btn btn-primary"
          onClick={this.handleLike}
        >
          Like
        </button>
      </div>
    );
  }
}

export default ClassComponent;