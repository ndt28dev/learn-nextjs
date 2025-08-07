"use client";
import { Carousel } from "@mantine/carousel";
import { Button, Paper, Text, Title, useMantineTheme } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import classes from "@/public/styles/CardsCarousel.module.css";

interface CardProps {
  image: string;
  title: string;
  category: string;
}

function Card({ image, title, category }: CardProps) {
  return (
    <Paper
      shadow="md"
      p="xl"
      radius="md"
      style={{ backgroundImage: `url(${image})` }}
      className={classes.card}
    >
      <div>
        <Text className={classes.category} size="xs">
          {category}
        </Text>
        <Title order={3} className={classes.title}>
          {title}
        </Title>
      </div>
      <Button variant="white" color="dark">
        Read article
      </Button>
    </Paper>
  );
}

const data = [
  {
    image:
      "https://www.made4home.com.vn/wp-content/uploads/2024/08/Sofa-CTKM-thang-814.avif",
    title: "Best forests to visit in North America",
    category: "nature",
  },
  {
    image:
      "https://www.made4home.com.vn/wp-content/uploads/2025/06/4-min-1536x1536.png",
    title: "Hawaii beaches review: better than you think",
    category: "beach",
  },
  {
    image: "https://www.made4home.com.vn/wp-content/uploads/2024/12/28.jpg",
    title: "Mountains at night: 12 best locations to enjoy the view",
    category: "nature",
  },
  {
    image:
      "https://www.made4home.com.vn/wp-content/uploads/2025/07/Banner-LavaForm-1536x1536.avif",
    title: "Aurora in Norway: when to visit for best experience",
    category: "nature",
  },
  {
    image:
      "https://noithatgiakho.com/upload/sanpham/large/ghe-sofa-bang-3-cho-boc-da-cao-cap-ba25-411-e5f6ad.jpg",
    title: "Best places to visit this winter",
    category: "tourism",
  },
  {
    image:
      "https://hungphatsaigon.vn/wp-content/uploads/2022/11/ghe-sofa-da-h-72.jpg",
    title: "Active volcanos reviews: travel at your own risk",
    category: "nature",
  },
];

export function CardsCarousel() {
  const theme = useMantineTheme();
  const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);
  const slides = data.map((item) => (
    <Carousel.Slide key={item.title}>
      <Card {...item} />
    </Carousel.Slide>
  ));

  return (
    <Carousel
      className="pt-3 pb-3"
      slideSize={{ base: "100%", sm: "50%" }}
      slideGap="md"
      align="start"
      slidesToScroll={mobile ? 1 : 2}
    >
      {slides}
    </Carousel>
  );
}
