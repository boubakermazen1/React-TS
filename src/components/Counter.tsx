// Import React and Component type
import { Component } from "react";

// Define a TypeScript interface for the state
interface CounterState {
  count: number; // 'count' is a number
}

// Since there are no props, we use {} as the props type
class Counter extends Component<{}, CounterState> {
  // Initialize the state with a type-safe value
  state: CounterState = {
    count: 0,
  };

  // Define the increment method using arrow function to bind 'this'
  increment = () => {
    // Update the state using the previous count
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
