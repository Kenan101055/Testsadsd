import {
  createListCollection,
  Flex,
  Image,
  Portal,
  Select,
  Stack,
} from "@chakra-ui/react";
import head1 from "./assets/head1.png";
import hands1 from "./assets/hands1.png";
import hands2 from "./assets/hands2.png";
import leg1 from "./assets/legs1.png";
import { useState } from "react";

const heads = createListCollection({
  items: [{ label: "Head 1", value: "head1" }],
});

const legs = createListCollection({
  items: [{ label: "Leg 1", value: "legs1" }],
});

const hands = createListCollection({
  items: [
    { label: "Hand 1", value: "hands1" },
    { label: "Hand 2", value: "hands2" },
  ],
});

export const MonsterCreator = () => {
  const [selectedHand, setSelectedHand] = useState<string[]>([]);
  console.log({ selectedHand });
  return (
    <Flex p="14rem">
      <Stack gap="5" width="320px">
        <Select.Root size="md" collection={heads}>
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="Select Head" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {heads.items.map((head) => (
                  <Select.Item item={head} key={head.value}>
                    {head.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>
        <Select.Root
          size="md"
          collection={hands}
          value={selectedHand}
          onValueChange={(e) => setSelectedHand(e.value)}
        >
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="Select hand" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {hands.items.map((hand) => (
                  <Select.Item item={hand} key={hand.value}>
                    {hand.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>
        <Select.Root size="md" collection={legs}>
          <Select.HiddenSelect />
          <Select.Control>
            <Select.Trigger>
              <Select.ValueText placeholder="Select leg" />
            </Select.Trigger>
            <Select.IndicatorGroup>
              <Select.Indicator />
            </Select.IndicatorGroup>
          </Select.Control>
          <Portal>
            <Select.Positioner>
              <Select.Content>
                {legs.items.map((leg) => (
                  <Select.Item item={leg} key={leg.value}>
                    {leg.label}
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Positioner>
          </Portal>
        </Select.Root>
      </Stack>
      <Flex position="relative">
        <Image top="22px" position="absolute" src={head1} />
        <Image
          top="40px"
          position="absolute"
          hidden={!selectedHand.length}
          src={selectedHand[0] === "hands1" ? hands1 : hands2}
        />
        <Image src={leg1} />
      </Flex>
    </Flex>
  );
};
