"use client";
import {
  IconBook,
  IconChartPie3,
  IconChevronDown,
  IconCode,
  IconCoin,
  IconFingerprint,
  IconNotification,
  IconSun,
  IconMoon,
  IconUser,
  IconLocation,
  IconAddressBook,
  IconMap,
  IconMapPin,
  IconTruckDelivery,
  IconLogout,
} from "@tabler/icons-react";
import {
  Anchor,
  Box,
  Button,
  Center,
  Collapse,
  Container,
  Divider,
  Drawer,
  HoverCard,
  ScrollArea,
  SimpleGrid,
  Text,
  ThemeIcon,
  UnstyledButton,
  useMantineTheme,
  Menu,
  useMantineColorScheme,
  useComputedColorScheme,
  Paper,
  Avatar,
} from "@mantine/core";
import {
  IconCalendar,
  IconPackage,
  IconSquareCheck,
  IconUsers,
} from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import { MantineLogo } from "@mantinex/mantine-logo";
import classes from "@/public/styles/HeaderMegaMenu.module.css";
import { IconSearch } from "@tabler/icons-react";
import { Autocomplete, Burger, Group } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { ActionIcon, TextInput, TextInputProps } from "@mantine/core";
import Link from "next/link";
import { useRouter } from "next/navigation";
import cx from "clsx";

const mockdata = [
  {
    icon: IconCode,
    title: "Open source",
    description: "This Pokémon’s cry is very loud and distracting",
  },
  {
    icon: IconCoin,
    title: "Free for everyone",
    description: "The fluid of Smeargle’s tail secretions changes",
  },
  {
    icon: IconBook,
    title: "Documentation",
    description: "Yanma is capable of seeing 360 degrees without",
  },
  {
    icon: IconFingerprint,
    title: "Security",
    description: "The shell’s rounded shape and the grooves on its.",
  },
  {
    icon: IconChartPie3,
    title: "Analytics",
    description: "This Pokémon uses its flying ability to quickly chase",
  },
  {
    icon: IconNotification,
    title: "Notifications",
    description: "Combusken battles with the intensely hot flames it spews",
  },
];

export default function HeaderMegaMenu(props: TextInputProps) {
  const router = useRouter();

  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });

  const [drawerOpened, { toggle: toggleDrawer, close: closeDrawer }] =
    useDisclosure(false);
  const [linksOpened, { toggle: toggleLinks }] = useDisclosure(false);
  const theme = useMantineTheme();

  const user = localStorage.getItem("email");

  const links = mockdata.map((item) => (
    <UnstyledButton className={classes.subLink} key={item.title}>
      <Group wrap="nowrap" align="flex-start">
        <ThemeIcon size={34} variant="default" radius="md">
          <item.icon size={22} color={theme.colors.blue[6]} />
        </ThemeIcon>
        <div>
          <Text size="sm" fw={500}>
            {item.title}
          </Text>
          <Text size="xs" c="dimmed">
            {item.description}
          </Text>
        </div>
      </Group>
    </UnstyledButton>
  ));

  return (
    <Paper
      radius={0}
      style={{
        position: "fixed",
        top: "0",
        right: "0",
        left: "0",
        zIndex: "999",
      }}
    >
      <Container size="lg">
        <header className={classes.header}>
          <Group justify="space-between" h="100%">
            <Link href="/">
              <MantineLogo size={30} />
            </Link>

            <Group h="100%" gap={0} visibleFrom="sm">
              <Link href="/" className={classes.link}>
                Home
              </Link>
              <Paper>
                <HoverCard
                  width={600}
                  position="bottom"
                  radius="md"
                  shadow="md"
                  withinPortal
                >
                  <HoverCard.Target>
                    <Link href="/features" className={classes.link}>
                      <Center inline>
                        <Box component="span" mr={5}>
                          Features
                        </Box>
                        <IconChevronDown
                          size={16}
                          color={theme.colors.blue[6]}
                        />
                      </Center>
                    </Link>
                  </HoverCard.Target>

                  <HoverCard.Dropdown style={{ overflow: "hidden" }}>
                    <Group justify="space-between" px="md">
                      <Text fw={500}>Features</Text>
                      <Anchor
                        href="#"
                        fz="xs"
                        onClick={() => {
                          router.push("/viewall");
                          closeDrawer();
                        }}
                      >
                        View all
                      </Anchor>
                    </Group>

                    <Divider my="sm" />

                    <SimpleGrid cols={2} spacing={0}>
                      {links}
                    </SimpleGrid>

                    <div className={classes.dropdownFooter}>
                      <Group justify="space-between">
                        <div>
                          <Text fw={500} fz="sm">
                            Get started
                          </Text>
                          <Text size="xs" c="dimmed">
                            Their food sources have decreased, and their numbers
                          </Text>
                        </div>
                        <Button
                          variant="default"
                          onClick={() => {
                            router.push("/user");
                            // closeDrawer();
                          }}
                        >
                          Get started
                        </Button>
                      </Group>
                    </div>
                  </HoverCard.Dropdown>
                </HoverCard>
              </Paper>
              <Link href="/blog" className={classes.link}>
                Blog
              </Link>
              <Link href="/contact" className={classes.link}>
                Contact
              </Link>
            </Group>

            <Group visibleFrom="sm">
              <TextInput
                radius="xl"
                size="sm"
                placeholder="Search questions"
                rightSectionWidth={42}
                leftSection={<IconSearch size={18} stroke={1.5} />}
                {...props}
              />
              {user ? (
                <Menu
                  transitionProps={{ transition: "pop-top-right" }}
                  position="top-end"
                  width={220}
                  withinPortal
                  radius="md"
                >
                  <Menu.Target>
                    <Button
                      rightSection={<IconChevronDown size={18} stroke={1.5} />}
                      variant="default"
                      className="border-0"
                      pr={12}
                      radius="md"
                    >
                      <Avatar
                        src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png"
                        alt="it's me"
                      />{" "}
                      <Text className="ms-2">Sophia Brown</Text>
                    </Button>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item
                      leftSection={
                        <IconUser
                          size={16}
                          color={theme.colors.blue[6]}
                          stroke={1.5}
                        />
                      }
                    >
                      Profile
                    </Menu.Item>
                    <Menu.Item
                      leftSection={
                        <IconMapPin
                          size={16}
                          color={theme.colors.pink[6]}
                          stroke={1.5}
                        />
                      }
                    >
                      Location
                    </Menu.Item>
                    <Menu.Item
                      leftSection={
                        <IconTruckDelivery
                          size={16}
                          color={theme.colors.cyan[6]}
                          stroke={1.5}
                        />
                      }
                    >
                      Orders
                    </Menu.Item>
                    <Menu.Item
                      leftSection={
                        <IconLogout
                          size={16}
                          color={theme.colors.violet[6]}
                          stroke={1.5}
                        />
                      }
                      onClick={() => {
                        router.push("/login");
                        localStorage.removeItem("email");
                      }}
                    >
                      Logout
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              ) : (
                <Button
                  variant="filled"
                  onClick={() => {
                    router.push("/login");
                    closeDrawer();
                  }}
                >
                  Log in
                </Button>
              )}
              <Group justify="center">
                <ActionIcon
                  onClick={() =>
                    setColorScheme(
                      computedColorScheme === "light" ? "dark" : "light"
                    )
                  }
                  variant="default"
                  size="lg"
                  radius="md"
                  aria-label="Toggle color scheme"
                >
                  <IconSun
                    className={cx(classes.icon, classes.light)}
                    stroke={1.5}
                  />
                  <IconMoon
                    className={cx(classes.icon, classes.dark)}
                    stroke={1.5}
                  />
                </ActionIcon>
              </Group>

              {/* <Button>Sign up</Button> */}
            </Group>

            <Burger
              opened={drawerOpened}
              onClick={toggleDrawer}
              hiddenFrom="sm"
            />
          </Group>
        </header>

        <Drawer
          opened={drawerOpened}
          onClose={closeDrawer}
          size="100%"
          padding="md"
          title="Navigation"
          hiddenFrom="sm"
          zIndex={1000000}
        >
          <ScrollArea h="calc(100vh - 80px" mx="-md">
            <Divider my="sm" />

            <a href="/" className={classes.link}>
              Home
            </a>
            <UnstyledButton className={classes.link} onClick={toggleLinks}>
              <Center inline>
                <Box component="span" mr={5}>
                  Features
                </Box>
                <IconChevronDown size={16} color={theme.colors.blue[6]} />
              </Center>
            </UnstyledButton>
            <Collapse in={linksOpened}>{links}</Collapse>
            <a href="/learn" className={classes.link}>
              Learn
            </a>
            <a href="/academy" className={classes.link}>
              Academy
            </a>

            <Divider my="sm" />

            <Group justify="center" grow pb="xl" px="md">
              <Autocomplete
                className={classes.search}
                placeholder="Search"
                leftSection={<IconSearch size={16} stroke={1.5} />}
                data={[
                  "React",
                  "Angular",
                  "Vue",
                  "Next.js",
                  "Riot.js",
                  "Svelte",
                  "Blitz.js",
                ]}
                visibleFrom="xs"
              />
              <Button
                variant="default"
                onClick={() => {
                  router.push("/login");
                  closeDrawer();
                }}
              >
                Log in
              </Button>
              {/* <Button>Sign up</Button> */}
            </Group>
          </ScrollArea>
        </Drawer>
      </Container>
    </Paper>
  );
}
