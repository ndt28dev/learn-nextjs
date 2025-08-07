"use client";

import {
  Container,
  Grid,
  Image,
  Title,
  Text,
  Button,
  Badge,
  Group,
  Divider,
  Flex,
} from "@mantine/core";
import { useSearchParams } from "next/navigation";

const items = [
  {
    title: "Norway Fjord Adventures",
    description:
      "With Fjord Tours you can explore more of the magical fjord landscapes with tours and activities on and around the fjords of Norway.",
    image:
      "https://bizweb.dktcdn.net/thumb/1024x1024/100/358/409/products/sofa-vang-ni-hien-dai-sf-01-f9.jpg?v=1675323767710",
    badge: "On Sale",
  },
  {
    title: "Norway Fjord Adventures",
    description:
      "With Fjord Tours you can explore more of the magical fjord landscapes with tours and activities on and around the fjords of Norway.",
    image:
      "https://noithatdangkhoa.com/wp-content/uploads/2024/06/ghe-sofa-vang-da-phong-khach-sfdk124.jpg",
    badge: "On Sale",
  },
  {
    title: "Norway Fjord Adventures",
    description:
      "With Fjord Tours you can explore more of the magical fjord landscapes with tours and activities on and around the fjords of Norway.",
    image:
      "https://www.goxanh.vn/image/cache/data/go-xanh/hinh-anh-ghe-sofa-don-bang-dai-600x600.jpg",
    badge: "On Sale",
  },
  {
    title: "Norway Fjord Adventures",
    description:
      "With Fjord Tours you can explore more of the magical fjord landscapes with tours and activities on and around the fjords of Norway.",
    image:
      "https://furnibuy.com/wp-content/uploads/2020/07/ghe-sofa-vang-ni-hien-dai-fb20153.jpg",
    badge: "On Sale",
  },
  {
    title: "Norway Fjord Adventures",
    description:
      "With Fjord Tours you can explore more of the magical fjord landscapes with tours and activities on and around the fjords of Norway.",
    image:
      "https://noithatgiakhanh.com/wp-content/uploads/2023/07/WB-1004-19_01-940x940_1800x1800-600x600.jpg",
    // badge: "On Sale",
  },
  {
    title: "Norway Fjord Adventures",
    description:
      "With Fjord Tours you can explore more of the magical fjord landscapes with tours and activities on and around the fjords of Norway.",
    image:
      "https://noithatgiakhanh.com/wp-content/uploads/2023/07/HGSC230_25_1800x1800-600x600.jpg",
    badge: "On Sale",
  },
];

export default function ProductDetail() {
  const searchParams = useSearchParams();
  const idx = Number(searchParams.get("index"));
  const product = items[idx];
  return (
    <Container size="lg" py="xl">
      <Grid gutter="xl">
        {/* Hình ảnh bên trái */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Image
            src={product.image}
            alt={product.title}
            radius="md"
            style={{ maxHeight: 500, objectFit: "cover" }}
          />
        </Grid.Col>

        {/* Thông tin bên phải */}
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Group mb="sm">
            <Title order={2}>{product.title}</Title>
            {product.badge && (
              <Badge color="pink" size="lg">
                {product.badge}
              </Badge>
            )}
          </Group>

          <Text size="xl" c="blue" fw={600} mb="sm">
            {product.price}
          </Text>

          <Divider my="sm" />

          <Text size="sm" c="dimmed" mb="md">
            {product.description}
          </Text>

          <Button color="blue" size="md" radius="md">
            Thêm vào giỏ hàng
          </Button>
        </Grid.Col>
      </Grid>
    </Container>
  );
}
