// Import React and FC (FunctionComponent) type
import { type FC } from "react";

// Define a TypeScript interface for the props
interface GreetingProps {
  name: string; // The 'name' prop must be a string
}

// Define the functional component with type annotation
const Greeting: FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
