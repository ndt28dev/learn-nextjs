import { Carousel } from "@mantine/carousel";
import { BackgroundImage, Center, Text, Box } from "@mantine/core";
import "@mantine/carousel/styles.css";

export default function Home() {
  return (
    <Carousel withIndicators height={400}>
      <Carousel.Slide>
        <Box h={"100%"}>
          <BackgroundImage
            src="https://img.freepik.com/premium-photo/modern-apartment-living-room-featuring-minimalist-decor-with-cozy-atmosphere-large-windows-welllit-space_1275033-1528.jpg"
            radius="sm"
            h={"100%"}
          >
            {/* <Center p="md" h="100%">
              <Text c="white">
                BackgroundImage component can be used to add any content on
                image. It is useful for hero headers and other similar sections
              </Text>
            </Center> */}
          </BackgroundImage>
        </Box>
      </Carousel.Slide>
      <Carousel.Slide>
        <Box h={"100%"}>
          <BackgroundImage
            src="https://static.vecteezy.com/system/resources/thumbnails/005/393/528/small_2x/luxury-modern-interior-design-livingroom-lighting-and-sunny-apartment-with-large-windows-and-view-sunset-3d-render-illustration-photo.jpeg"
            radius="sm"
            h={"100%"}
          ></BackgroundImage>
        </Box>
      </Carousel.Slide>
      <Carousel.Slide>
        <Box h={"100%"}>
          <BackgroundImage
            src="https://png.pngtree.com/thumb_back/fh260/background/20230713/pngtree-modern-living-space-featuring-oversized-white-sofa-and-expansive-beige-wall-image_3856767.jpg"
            radius="sm"
            h={"100%"}
          ></BackgroundImage>
        </Box>
      </Carousel.Slide>
      <Carousel.Slide>
        <Box h={"100%"}>
          <BackgroundImage
            src="https://static.vecteezy.com/system/resources/thumbnails/002/577/494/small_2x/luxury-open-living-room-with-wooden-wall-mock-up-and-large-windows-overlooking-the-night-sky-3d-render-illustration-bright-color-interior-design-photo.jpg"
            radius="sm"
            h={"100%"}
          ></BackgroundImage>
        </Box>
      </Carousel.Slide>
    </Carousel>
  );
}
