"use client";
import {
  BackgroundImage,
  Box,
  Button,
  Center,
  Container,
  Flex,
  Grid,
  Group,
  Text,
} from "@mantine/core";
import Home from "@/components/Home";
import { CardsCarousel } from "@/components/CardCarousel";
import CarouselCard from "@/components/CarouselCard";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  return (
    <Container size="lg">
      <Home />
      <CardsCarousel />
      <Grid>
        <Grid.Col span={8}>
          <Group h={"100%"}>
            <BackgroundImage
              src="https://file.hstatic.net/200000825099/file/ghe-sofa-phong-khach-sang-trong-tp-6617-noithathungphatsg1-1_04d3ba5344d4414daa307d23cde785d6.jpg"
              radius="md"
              h={"100%"}
              className="position-relative"
              style={{ overflow: "hidden" }}
            >
              <Center
                p="lg"
                pos="absolute"
                top={0}
                left={0}
                right={0}
                bottom={0}
                bg="rgba(0, 0, 0, 0.5)"
              >
                <Group>
                  <Text c="white">
                    BackgroundImage component can be used to add any content on
                    image. It is useful for hero headers and other similar
                    sections
                  </Text>
                  <Button
                    onClick={() => {
                      router.push("/features");
                    }}
                  >
                    All Products
                  </Button>
                </Group>
              </Center>
            </BackgroundImage>
          </Group>
        </Grid.Col>
        <Grid.Col span={4}>
          <CarouselCard />
        </Grid.Col>
      </Grid>
    </Container>
  );
}
