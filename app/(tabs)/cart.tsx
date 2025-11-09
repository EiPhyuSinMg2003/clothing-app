import { Alert, ScrollView } from "react-native";

import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Image } from "expo-image";

import { Button, ButtonIcon, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { AddIcon, RemoveIcon } from "@/components/ui/icon";

import { TrashIcon } from "lucide-react-native";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
} from "@/components/ui/alert-dialog";
import useCartStore from "@/store/cartStore";
import { useRouter } from "expo-router";

const blurhash =
  "|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[";

export default function CartScreen() {
  const router = useRouter();
  const {
    carts,
    updateCart,
    clearCart,
    getTotalItems,
    getTotalPrice,
    removeFromCart,
  } = useCartStore();
  const [deleteProduct, setDeleteProduct] = useState<{
    productId: number;
    itemId: number;
  } | null>(null);
  const [showAlertDialog, setShowAlertDialog] = useState(false);
  const handleClose = () => setShowAlertDialog(false);
  const handleDelete = () => {
    if (!deleteProduct) return;
    removeFromCart(deleteProduct.productId, deleteProduct.itemId);
    setShowAlertDialog(false);
  };

  const deleteAllCarts = () => {
    Alert.alert(
      "Deleting all the carts will remove it permanently and cannot be undone.",
      "Are you sure you want to delete all carts?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            clearCart();
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white px-4">
      {carts.length === 0 ? (
        <Box className="flex-1 items-center justify-center">
          <Heading className="mb-4 text-center">Your Cart is Empty</Heading>
          <Text className="mb-6 text-center text-gray-500">
            Add some products to your cart to see them here{" "}
          </Text>
          <Button
            size="lg"
            className="bg-blue-500"
            onPress={() => {
              router.navigate("/");
            }}
          >
            <ButtonText>Go to Shop</ButtonText>
          </Button>
        </Box>
      ) : (
        <Box>
          <ScrollView showsVerticalScrollIndicator={false}>
            <HStack className="mt-2 items-center justify-between px-4">
              <Heading className="mb-4 mt-2 text-center">
                Shopping Cart - {getTotalItems()}
              </Heading>
              <Button
                size="lg"
                variant="link"
                className="items center mb-2 mr-2"
                onPress={deleteAllCarts}
              >
                <ButtonText className="text-red-600">Delete All</ButtonText>
                <ButtonIcon as={TrashIcon} color="red" />
              </Button>
            </HStack>

            <VStack space="md" className="px-4">
              {carts.map((product) => (
                <HStack
                  key={product.id}
                  className="jusitfy-between rounded-lg border-2 border-gray-200 px-4 py-3"
                >
                  <VStack className="w-1/4">
                    <Image
                      style={[
                        { width: "50%", aspectRatio: 3 / 4, borderRadius: 5 },
                      ]}
                      source={product.image}
                      placeholder={{ blurhash }}
                      contentFit="cover"
                      transition={1000}
                    />
                    <Text numberOfLines={1} ellipsizeMode="tail">
                      {product.title}
                    </Text>
                  </VStack>

                  <VStack space="sm" className="w-3/4 pl-4">
                    {product.items.map((item) => (
                      <HStack
                        key={item.id}
                        space="3xl"
                        className="bg-slate items-center justify-center"
                      >
                        <VStack className="w-1/3 items-end">
                          <Text size="sm" className="font-light">
                            {item.color} - {item.size}
                          </Text>
                          <Text className="text-gray-500">
                            ${product.price} x {item.quantity}
                          </Text>
                        </VStack>
                        <HStack space="lg" className="items-center">
                          <Button
                            size="xs"
                            variant="outline"
                            className="border-gray-300"
                            onPress={() =>
                              updateCart(product.id, item.id, item.quantity + 1)
                            }
                            isDisabled={item.quantity <= 1 ? true : false}
                          >
                            <ButtonIcon as={AddIcon} />
                          </Button>

                          <Text bold className="text-green-700">
                            {item.quantity}
                          </Text>

                          <Button
                            size="xs"
                            variant="outline"
                            className="border-gray-300"
                            onPress={() =>
                              updateCart(product.id, item.id, item.quantity - 1)
                            }
                          >
                            <ButtonIcon as={RemoveIcon} />
                          </Button>
                          <Button
                            className="mr-5"
                            size="lg"
                            variant="link"
                            onPress={() => {
                              console.log("clicked");
                              setDeleteProduct({
                                productId: product.id,
                                itemId: item.id,
                              });
                              setShowAlertDialog(true);
                            }}
                          >
                            <ButtonIcon as={TrashIcon} />
                          </Button>
                        </HStack>
                      </HStack>
                    ))}
                  </VStack>
                </HStack>
              ))}
            </VStack>

            <VStack className="px-4">
              <HStack className="my-6 justify-between px-4">
                <Text bold size="lg">
                  Total Price :
                </Text>
                <Text bold size="lg">
                  ${getTotalPrice()}
                </Text>
              </HStack>
              <Button size="lg" className="bg-green-600">
                <ButtonText> CheckOut</ButtonText>
              </Button>
            </VStack>
          </ScrollView>
        </Box>
      )}

      <AlertDialog
        isOpen={showAlertDialog}
        onClose={handleClose}
        size="md"
        className="z-50"
      >
        <AlertDialogBackdrop />
        <AlertDialogContent>
          <AlertDialogHeader>
            <Heading className="font-semibold text-typography-950" size="md">
              Are you sure you want to delete this cart?
            </Heading>
          </AlertDialogHeader>
          <AlertDialogBody className="mb-4 mt-3">
            <Text size="sm">Please confirm if you want to proceed.</Text>
          </AlertDialogBody>
          <AlertDialogFooter className="mt-5">
            <Button
              variant="outline"
              action="secondary"
              onPress={handleClose}
              size="sm"
            >
              <ButtonText>Cancel</ButtonText>
            </Button>
            <Button size="sm" onPress={handleDelete} className="bg-red-500">
              <ButtonText>Delete</ButtonText>
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SafeAreaView>
  );
}
