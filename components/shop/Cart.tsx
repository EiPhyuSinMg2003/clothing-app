import { Icon } from "@/components/ui/icon";
import useCartStore from "@/store/cartStore";
import { useRouter } from "expo-router";
import { ShoppingCartIcon } from "lucide-react-native";
import React from "react";
import { Pressable } from "react-native";
import { Badge, BadgeText } from "../ui/badge";
import { VStack } from "../ui/vstack";

const Cart = () => {
  const router = useRouter();
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <Pressable
      className="items-center"
      onPress={() => router.navigate("/cart")}
    >
      <VStack>
        {totalItems > 0 && (
          <Badge
            className={`z-10 self-end ${
              totalItems > 9 ? "h-[20px] w-[25px]" : "h-[22px] w-[22px]"
            } -mb-3 -mr-4 rounded-full bg-red-600`}
            variant="solid"
          >
            <BadgeText className="font-bold text-white">{totalItems}</BadgeText>
          </Badge>
        )}
        <Icon className="text-black-500" as={ShoppingCartIcon} size="xl" />
      </VStack>
    </Pressable>
  );
};

export default Cart;
