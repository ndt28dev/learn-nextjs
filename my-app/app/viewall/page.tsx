// "use client";
// import { AppDispatch, RootState } from "@/redux/store";
// import { Button, Container, Flex, Group } from "@mantine/core";
// import { Table, TableData } from "@mantine/core";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { incremented, decremented } from "@/redux/slice/countSlice";
// import { fetchBlogs } from "@/redux/slice/blogSlice";

// export default function ViewAllPage() {
//   const dispatch = useDispatch<AppDispatch>();
//   const count = useSelector((state: RootState) => state.count.value);
//   const blog = useSelector((state: RootState) => state.blog.blogs);
//   useEffect(() => {
//     dispatch(fetchBlogs());
//   }, []);

//   console.log("Blogs from Redux:", blog);

//   const rows = blog.map((bl, idx) => (
//     <Table.Tr key={idx}>
//       <Table.Td>{bl.id}</Table.Td>
//       <Table.Td>{bl.title}</Table.Td>
//       <Table.Td>{bl.author}</Table.Td>
//       <Table.Td>{bl.content}</Table.Td>
//     </Table.Tr>
//   ));
//   return (
//     <Container size={"lg"}>
//       <Flex>
//         <Group>
//           <h1>{count}</h1>
//           <Button
//             onClick={() => {
//               dispatch(incremented(1));
//             }}
//           >
//             +
//           </Button>
//           <Button
//             onClick={() => {
//               dispatch(decremented(1));
//             }}
//           >
//             -
//           </Button>
//         </Group>
//       </Flex>
//       <Table stickyHeader stickyHeaderOffset={60}>
//         <Table.Thead>
//           <Table.Tr>
//             <Table.Th>Element position</Table.Th>
//             <Table.Th>Element name</Table.Th>
//             <Table.Th>Symbol</Table.Th>
//             <Table.Th>Atomic mass</Table.Th>
//           </Table.Tr>
//         </Table.Thead>
//         <Table.Tbody>{rows}</Table.Tbody>
//       </Table>
//     </Container>
//   );
// }

"use client";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Button, Container, Flex, Group, Table } from "@mantine/core";
import { useState } from "react";

const fetchBlogs = async () => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const res = await axios.get("http://localhost:8000/blogs");
  return res.data;
};

export default function ViewAllPage() {
  const [count, setCount] = useState(0);

  const {
    data: blogs = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
    staleTime: 1000 * 60 * 5,
    cacheTime: 1000 * 60 * 10,
    refetchOnWindowFocus: true,
  });

  const rows = blogs.map((bl) => (
    <Table.Tr key={bl.id}>
      <Table.Td>{bl.id}</Table.Td>
      <Table.Td>{bl.title}</Table.Td>
      <Table.Td>{bl.author}</Table.Td>
      <Table.Td>{bl.content}</Table.Td>
    </Table.Tr>
  ));

  return (
    <Container size={"lg"}>
      {isLoading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <>
          <Flex>
            <Group>
              <h1>{count}</h1>
              <Button onClick={() => setCount((c) => c + 1)}>+</Button>
              <Button onClick={() => setCount((c) => c - 1)}>-</Button>
            </Group>
          </Flex>
          <Table stickyHeader stickyHeaderOffset={60}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>ID</Table.Th>
                <Table.Th>Title</Table.Th>
                <Table.Th>Author</Table.Th>
                <Table.Th>Content</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        </>
      )}
      {isError && <p>Lỗi: {error.message}</p>}
    </Container>
  );
}
