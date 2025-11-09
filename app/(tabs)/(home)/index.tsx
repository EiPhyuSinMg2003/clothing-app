import Cart from "@/components/shop/Cart";
import Title from "@/components/shop/Title";
import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { VStack } from "@/components/ui/vstack";
import { FlashList } from "@shopify/flash-list";
import { Image } from "expo-image";
import React, { useState } from "react";
import { Dimensions, ScrollView } from "react-native";

import Category from "@/components/shop/Category";
import Product from "@/components/shop/Product";
import { Box } from "@/components/ui/box";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { categories, products } from "@/data";
import { MoveUpRight } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

export default function HomeScreen() {
  const [select, setSelect] = useState(1);
  const width = Dimensions.get("screen").width;
  const numColumns = width < 600 ? 2 : width < 768 ? 3 : 4;
  const itemWidth = width / numColumns - 30;

  const handleSelect = (id: number) => {
    setSelect(id);
  };
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-white">
      {/*edges={["top"]}pr mha ount ka white bar pyout thwr */}
      <HStack className="my-2 items-center justify-between px-5">
        <Pressable className="ml-8">
          <Image
            style={{ width: 40, height: 25 }}
            source={require("@/assets/images/n.png")}
            placeholder={{ blurhash }}
            contentFit="cover"
            transition={1000}
          />
        </Pressable>
        <Pressable className="mr-4">
          <Cart />
        </Pressable>
      </HStack>

      <ScrollView>
        <Image
          style={{ width: "100%", aspectRatio: 20 / 9 }}
          source={require("@/data/shop/banner6.jpg")}
          placeholder={{ blurhash }}
          contentFit="cover"
          transition={1000}
        />
        <VStack className="mt-4 px-5">
          <Title title="Shop By Category" actionText="See All" />
          <FlashList
            data={categories}
            extraData={select}
            renderItem={({ item }) => (
              <Category {...item} select={select} onSelect={handleSelect} />
            )}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            estimatedItemSize={90}
            showsHorizontalScrollIndicator={false}
          />
          <Title title="Recommended For You" actionText="See All" />
          <FlashList
            data={products}
            numColumns={numColumns}
            renderItem={({ item }) => <Product {...item} />}
            keyExtractor={(item) => item.id.toString()}
            estimatedItemSize={300}
            showsVerticalScrollIndicator={false}
            contentContainerClassName="mt-4"
            // numColumn > 1 fik mh aton loh ya
            ListFooterComponent={() => (
              <Box className="h-40">
                <Button className="mx-auto rounded-lg bg-green-400">
                  <ButtonText size="lg" className="font-bold">
                    Explore More
                  </ButtonText>
                  <ButtonIcon as={MoveUpRight} className="ml-1" />
                </Button>
              </Box>
            )}
          />
        </VStack>
      </ScrollView>
    </SafeAreaView>
  );
}
