import { Flex, Button } from "@chakra-ui/react";
import { Link } from "react-router";

export const App = () => {
  return (
    <Flex gap='24px' h="100vh" justifyContent="center" alignItems="center">
      <Link to="/gallery">
        <Button>Gallery</Button>
      </Link>
      <Link to="/monster-creator">
        <Button>Monster Creator</Button>
      </Link>
    </Flex>
  );
};
