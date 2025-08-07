"use client";
import { Center, Grid, useMantineTheme } from "@mantine/core";
import {
  Card,
  Image,
  Text,
  Badge,
  Button,
  Group,
  Pagination,
} from "@mantine/core";
import { useRouter } from "next/navigation";
import { useState } from "react";

const items = Array.from({ length: 40 }).map((_, i) => ({
  title: `Sản phẩm ${i + 1}`,
  description:
    "With Fjord Tours you can explore more of the magical fjord landscapes with tours and activities on and around the fjords of Norway.",
  image:
    "https://noithatgiakhanh.com/wp-content/uploads/2023/07/HGSC230_25_1800x1800-600x600.jpg",
  badge: i % 2 === 0 ? "On Sale" : undefined,
}));

export default function Cards() {
  const router = useRouter();

  const [activePage, setActivePage] = useState(1);
  const itemsPerPage = 8;

  const paginatedItems = items.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const handleOnClick = (index) => {
    router.push(`/features/detailproduct?index=${index}`);
  };

  const htmlItems = paginatedItems.map((item, idx) => {
    return (
      <Grid.Col
        key={idx}
        span={{ base: 6, md: 4, lg: 3 }}
        className="position-relative"
      >
        <Card shadow="sm" padding="lg" radius="md" withBorder>
          <Card.Section>
            <Image src={item.image} height={160} alt="Norway" />
          </Card.Section>

          <Group justify="space-between" mt="md" mb="xs">
            <Text fw={500}>{item.title}</Text>
          </Group>

          <Text size="sm" c="dimmed">
            {item.description}
          </Text>

          <Button
            color="blue"
            fullWidth
            mt="md"
            radius="md"
            onClick={() => handleOnClick(idx)}
          >
            Book classic tour now
          </Button>
        </Card>
        {item.badge && (
          <Badge
            style={{
              position: "absolute",
              top: "15px",
              right: "-0px",
              zIndex: 1,
            }}
            color="pink"
          >
            {item.badge}
          </Badge>
        )}
      </Grid.Col>
    );
  });

  return (
    <>
      <Grid>{htmlItems}</Grid>
      <Center className="pt-3">
        <Pagination
          total={Math.ceil(items.length / itemsPerPage)}
          value={activePage}
          onChange={setActivePage}
          withEdges
          radius={"lg"}
        />
      </Center>
    </>
  );
}
