"use client";
import {
  AspectRatio,
  Avatar,
  Card,
  Container,
  Grid,
  Group,
  Image,
  Text,
} from "@mantine/core";
import classes from "@/public/styles/ArticlesCardsGrid.module.css";

const mockdata = [
  {
    title: "Top 10 places to visit in Norway this summer",
    image:
      "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=720&q=80",
    date: "August 18, 2022",
  },
  {
    title: "Best forests to visit in North America",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=720&q=80",
    date: "August 27, 2022",
  },
  {
    title: "Hawaii beaches review: better than you think",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=720&q=80",
    date: "September 9, 2022",
  },
  {
    title: "Mountains at night: 12 best locations to enjoy the view",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=720&q=80",
    date: "September 12, 2022",
  },
];

export default function ArticlesCardsGrid() {
  const cards = mockdata.map((article) => (
    <Card
      key={article.title}
      p="xs"
      radius="md"
      component="a"
      href="#"
      className={`${classes.card} mb-3`}
    >
      <AspectRatio ratio={1920 / 1080}>
        <Image src={article.image} radius="md" />
      </AspectRatio>
      <Text className={classes.date}>{article.date}</Text>
      <Text className={classes.title}>{article.title}</Text>
    </Card>
  ));

  return (
    <Container size={"lg"}>
      <Grid>
        <Grid.Col span={8}>{cards}</Grid.Col>
        <Grid.Col span={4}>
          {Array.from({ length: 3 }).map((_, index) => (
            <Card
              withBorder
              radius="md"
              p={"md"}
              className={`${classes.card} mb-3`}
            >
              <Image
                src="https://images.unsplash.com/photo-1602080858428-57174f9431cf?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80"
                className={classes.image}
              />

              <div className={classes.body}>
                <Text tt="uppercase" c="dimmed" fw={700} size="xs">
                  technology
                </Text>
                <Text className={classes.title} mt="xs" mb="md">
                  The best laptop for Frontend engineers in 2022
                </Text>
                <Group wrap="nowrap" gap="xs">
                  <Group gap="xs" wrap="nowrap">
                    <Avatar
                      size={20}
                      src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-8.png"
                    />
                    <Text size="xs">Elsa Typechecker</Text>
                  </Group>
                  <Text size="xs" c="dimmed">
                    •
                  </Text>
                  <Text size="xs" c="dimmed">
                    Feb 6th
                  </Text>
                </Group>
              </div>
            </Card>
          ))}
        </Grid.Col>
      </Grid>
    </Container>
  );
}
