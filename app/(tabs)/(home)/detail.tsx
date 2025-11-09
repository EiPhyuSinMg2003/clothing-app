import Cart from "@/components/shop/Cart";
import ViewPager from "@/components/shop/ViewPager";
import {
  Checkbox,
  CheckboxGroup,
  CheckboxIcon,
  CheckboxIndicator,
  CheckboxLabel,
} from "@/components/ui/checkbox";
import { Fab, FabIcon, FabLabel } from "@/components/ui/fab";
import { HStack } from "@/components/ui/hstack";
import { AddIcon, CheckIcon, Icon, RemoveIcon } from "@/components/ui/icon";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { Toast, ToastDescription, useToast } from "@/components/ui/toast";
import { VStack } from "@/components/ui/vstack";
import { products } from "@/data";
import type { CartItem, CartType } from "@/types";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";

import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
} from "@/components/ui/actionsheet";

import { Box } from "@/components/ui/box";
import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import useCartStore from "@/store/cartStore";
import { Heart, Star, XCircle } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { ScrollView } from "react-native";

const Detail = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const product = products.find((p) => p.id === +id);

  const [more, setMore] = useState(false);
  const [colors, setColors] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [showActionsheet, setShowActionsheet] = useState(false);
  const [ready, setReady] = useState(false);

  const { addToCart } = useCartStore();
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const colorsRef = useRef<string[]>([]);
  const sizesRef = useRef<string[]>([]);

  useEffect(() => {
    if (colors.length > 0 && sizes.length > 0) {
      setReady(true);
    } else {
      setReady(false);
    }
  }, [colors, sizes]);

  const handleClose = () => setShowActionsheet(false);

  const submitHandler = () => {
    setShowActionsheet(false);
    if (quantity === 0 || colors.length === 0 || sizes.length === 0) return;
    // || colors.length === 0 || sizes.length === 0
    // generate all combinations
    const newItems: CartItem[] = [];
    colors.forEach((color) => {
      sizes.forEach((size) => {
        newItems.push({
          id: Math.random(),
          color,
          size,
          quantity,
        });
      });
    });

    // update cart once
    setCart((prev) => [...newItems, ...prev]);

    // reset selections
    setColors([]);
    setSizes([]);
    setQuantity(1);
  };

  const toast = useToast();
  const [toastId, setToastId] = useState(0);

  const handleToast = (description: string) => {
    toast.show({
      placement: "bottom",
      duration: 4000, // 3 seconds
      render: () => (
        <Toast action="info" variant="solid" className="bg-pink-500">
          <ToastDescription>{description}</ToastDescription>
        </Toast>
      ),
    });
  };

  const addCartToStore = () => {
    if (cart.length === 0) {
      handleToast("Your cart is empty. \n Please add items to your cart first");
      return; // exit early
    }

    const cartProduct: CartType = {
      id: product!.id,
      title: product!.title,
      image: product!.image,
      price: product!.price,
      items: cart,
    };

    addToCart(cartProduct); // add to store
    setCart([]); // reset local cart
    router.back(); // go back to previous screen
  };

  return (
    <VStack className="flex-1 bg-white">
      <Stack.Screen
        options={{
          headerTitle: "Product Detail",
          headerBackTitle: "Home",
          headerRight: () => (
            <Pressable className="mr-4">
              <Cart />
            </Pressable>
          ),
        }}
      />
      <ViewPager />
      <ScrollView showsVerticalScrollIndicator={false}>
        <VStack className="mt-4 px-7" space="sm">
          <HStack className="items-center justify-between">
            <HStack space="sm" className="items-center">
              <Text className="font-semibold text-gray-500">
                {product?.brand}
              </Text>
              <Icon
                as={Star}
                size="xs"
                className="mt-1 text-sm font-semibold text-orange-500"
              />
              <Text size="sm" className="mt-0.5 font-semibold text-gray-400">
                {product?.star}
              </Text>
              <Text size="xs" className="mt-1 text-gray-500">
                ({product?.quantity})
              </Text>
            </HStack>
            <Pressable className="absolute right-2 top-2 rounded-full bg-zinc-100/40">
              <Icon
                as={Heart}
                size="md"
                className="mr-2 h-5 w-5"
                stroke={product!.users?.length > 0 ? "#ef4444" : "#9ca3af"}
                fill={product!.users?.length > 0 ? "#ef4444" : "none"}
              />
            </Pressable>
          </HStack>

          <Text
            className="font-semibold text-black"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {product?.title}
          </Text>

          <HStack space="sm">
            <Text className="font-medium text-green-700">
              ${product?.price.toFixed(2)}
            </Text>
            {product?.discount! > 0 && (
              <Text className="text-gray-500 line-through">
                ${product?.discount.toFixed(2)}
              </Text>
            )}
          </HStack>

          <VStack>
            <Text
              className="text-justify text-gray-700"
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {product?.description}
            </Text>
            <Pressable onPress={() => setMore((p) => !p)}>
              <Text className="font-medium" size="sm" italic>
                {more ? "See Less" : "See More"}
              </Text>
            </Pressable>
          </VStack>

          <Text className="mb-2 mt-2 font-medium">Choose Colors</Text>
          <CheckboxGroup
            value={colors}
            onChange={(val) => {
              setColors(val);
              colorsRef.current = val;
            }}
          >
            <HStack space="xl">
              {product?.colors.map((item) => (
                <Checkbox
                  value={item.name}
                  key={item.id}
                  isDisabled={!item.stock}
                >
                  <CheckboxIndicator>
                    <CheckboxIcon as={CheckIcon} />
                  </CheckboxIndicator>
                  <CheckboxLabel>{item.name}</CheckboxLabel>
                </Checkbox>
              ))}
            </HStack>
          </CheckboxGroup>

          <Text className="mb-2 mt-2 font-medium">Choose Size</Text>
          <CheckboxGroup
            value={sizes}
            onChange={(val) => {
              setSizes(val);
              sizesRef.current = val;
            }}
          >
            <HStack space="xl">
              {product?.sizes.map((item) => (
                <Checkbox
                  value={item.name}
                  key={item.id}
                  isDisabled={!item.stock}
                >
                  <CheckboxIndicator>
                    <CheckboxIcon as={CheckIcon} />
                  </CheckboxIndicator>
                  <CheckboxLabel>{item.name}</CheckboxLabel>
                </Checkbox>
              ))}
            </HStack>
          </CheckboxGroup>

          <Button
            size="lg"
            className="mt-6 self-start rounded-lg bg-sky-500"
            onPress={() => {
              setTimeout(() => {
                if (
                  colorsRef.current.length > 0 &&
                  sizesRef.current.length === 1
                ) {
                  setShowActionsheet(true);
                } else {
                  handleToast("Please select at least 1 color and 1 size");
                }
              }, 0);
            }}
          >
            <ButtonText>Set Quantity</ButtonText>
          </Button>
          {/*<Text size="md" bold className="ml-2 font-semibold text-gray-500">
            Total Price - ${Number(product!.price.toFixed(2)) * totalItems}{" "}
          </Text>*/}
          {cart.length > 0 && (
            <VStack space="sm">
              {cart.map((c) => (
                <HStack
                  key={c.id}
                  className="items-center justify-between rounded-md bg-slate-100 px-2 py-1"
                >
                  <HStack space="md" className="items-center">
                    <Icon as={AddIcon} size="sm" />
                    <Text className="justify-between">
                      {c.color}-{c.size} (Quantity- {c.quantity} )
                    </Text>
                  </HStack>
                  <Button
                    size="md"
                    className="mr-4"
                    variant="link"
                    onPress={() =>
                      setCart((prev) => prev.filter((item) => item.id !== c.id))
                    }
                  >
                    <ButtonIcon as={XCircle} />
                  </Button>
                </HStack>
              ))}
            </VStack>
          )}
        </VStack>

        <Box className="h-40" />
      </ScrollView>

      <Fab
        size="md"
        placement="bottom right"
        className="mb-18 bg-green-600"
        onPress={addCartToStore}
      >
        <FabIcon as={AddIcon} size="md" />
        <FabLabel bold>Add To Cart</FabLabel>
      </Fab>

      <Actionsheet isOpen={showActionsheet} onClose={handleClose}>
        <ActionsheetBackdrop />
        <ActionsheetContent>
          <ActionsheetDragIndicatorWrapper>
            <ActionsheetDragIndicator />
          </ActionsheetDragIndicatorWrapper>

          <VStack className="w-full items-center justify-center pt-5">
            <Text bold className="mt-8">
              You chose colors and size
            </Text>
            <Text>
              {colors.join(", ")}-{sizes.join(", ")}
            </Text>
            <Text>Please set quantity</Text>
            <Text bold className="my-8" size="5xl">
              {quantity}
            </Text>

            <HStack className="w-full" space="lg">
              <Button
                size="lg"
                className="flex-1 bg-sky-500"
                onPress={() => setQuantity((q) => q + 1)}
              >
                <ButtonText>Increase</ButtonText>
                <ButtonIcon as={AddIcon} />
              </Button>

              <Button
                size="lg"
                className="flex-1 bg-sky-500"
                onPress={() => {
                  if (quantity === 1) return;
                  setQuantity((q) => q - 1);
                }}
              >
                <ButtonText>Decrease</ButtonText>
                <ButtonIcon as={RemoveIcon} />
              </Button>
            </HStack>

            <Button
              size="lg"
              className="mb-2 mt-6 bg-green-500"
              onPress={submitHandler}
            >
              <ButtonText className="flex-1 text-center font-bold">
                Confirm
              </ButtonText>
            </Button>

            <Button
              size="lg"
              className="mb-12 mt-6 bg-gray-500"
              onPress={handleClose}
            >
              <ButtonText className="flex-1 text-center font-bold">
                Cancel
              </ButtonText>
            </Button>
          </VStack>
        </ActionsheetContent>
      </Actionsheet>
    </VStack>
  );
};

export default Detail;
