import { Pressable } from "@/components/ui/pressable";
import { ProductType } from "@/types";
import { Image } from "expo-image";
import { Card } from "../ui/card";
import { HStack } from "../ui/hstack";
//import { Icon, StarIcon } from "../ui/icon/index.web";
import { useRouter } from "expo-router";
import { Heart, Star } from "lucide-react-native";
import { Icon } from "../ui/icon";
import { Text } from "../ui/text";
import { VStack } from "../ui/vstack";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

const Product = ({
  id,
  brand,
  title,
  star,
  quantity,
  price,
  discount,
  image,
  users,
}: ProductType) => {
  const router = useRouter();
  return (
    <Pressable
      className="mx-2 mb-4"
      onPress={() => router.navigate({ pathname: "/detail", params: { id } })}
    >
      <Card className="bg-background p-0">
        <Image
          style={{ width: "100%", aspectRatio: 3 / 4, borderRadius: 5 }}
          source={image}
          placeholder={blurhash}
          contentFit="cover"
          transition={1000}
        />
        <Pressable className="absolute right-2 top-2 rounded-full bg-zinc-100/40">
          {/*<IconSymbol
            size={18}
            name={users.length > 0 ? "heart.fill" : "heart"}
            color="#E66F2D"
          />*/}
          <Icon
            as={Heart}
            size="md"
            className="m-3 h-5 w-5"
            stroke={users?.length > 0 ? "#ef4444" : "#9ca3af"} // Tailwind red-400, gray-400
            fill={users?.length > 0 ? "#ef4444" : "none"} // Only fill when liked
          />
        </Pressable>

        <VStack className="mt-2" space="xs">
          <HStack space="sm">
            <Text className="font-semibold text-gray-500">{brand}</Text>
            <Icon
              as={Star}
              size="xs"
              className="mt-1 text-sm font-semibold text-orange-500"
            />
            <Text size="sm" className="mt-0.5 font-semibold text-gray-400">
              {star}
            </Text>
            <Text size="xs" className="mt-1 text-gray-500">
              ({quantity})
            </Text>
          </HStack>
          <Text
            className="font-semibold text-black"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {title}
          </Text>
          <HStack space="sm">
            <Text className="font-medium text-green-700">
              ${price.toFixed(2)}
            </Text>
            {discount! > 0 && (
              <Text className="text-gray-500 line-through">
                ${discount.toFixed(2)}
              </Text>
            )}
          </HStack>
        </VStack>
      </Card>
    </Pressable>
  );
};

export default Product;
