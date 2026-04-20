import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import HomePageStyles from "../../constants/HomePageStyles";

const fetchOrder = async () => {
  try {
    const res = await fetch("https://mocki.io/v1/0a7b1d9c-9b0f-4d2b", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error("API Error");
    const data = await res.json();
    return data;
  } catch (error) {
    console.log("API Error, using mock data", error);
    // Return mock data if API fails
    return {
      pickupLocation: "حي الياسمين، طريق الملك عبدالعزيز، الرياض",
      destination: "حي النخيل، شارع التخصصي، الرياض",
      date: "15 أكتوبر 2023",
      time: "09:00 صباحا",
      price: "850 ر.س",
    };
  }
};

export default function OrderSummaryScreen() {
  const router = useRouter();

  const { data, isLoading, error } = useQuery({
    queryKey: ["order"],
    queryFn: fetchOrder,
  });

  useEffect(() => {
    if (data) {
      console.log("Order Loaded:", data);
    }
  }, [data]);

  const onSubmit = () => {
    console.log("Order Confirmed");
    router.replace("/");
  };

  if (isLoading) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return <Text>حدث خطأ</Text>;
  }

  return (
    <View style={HomePageStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={HomePageStyles.header}>
          <Ionicons name="arrow-forward" size={22} color="#0066CC" />
          <Text style={HomePageStyles.title}>ملخص الطلب</Text>
          <Text style={HomePageStyles.title1}>سويفت شيفت</Text>
        </View>

        <View>
          <Image
            source={require("../../assets/images/Step3.png")}
            style={{ width: "100%", height: 120, resizeMode: "contain" }}
          />
        </View>

        <View style={HomePageStyles.card}>
          <Text style={HomePageStyles.cardTitle}>🚚 تفاصيل النقل</Text>

          <View style={HomePageStyles.row}>
            <View style={HomePageStyles.dotGreen} />
            <Text style={HomePageStyles.text}>
              نقطة الانطلاق : حي الياسمين، طريق الملك عبدالعزيز، الرياض
            </Text>
          </View>

          <View style={HomePageStyles.row}>
            <View style={HomePageStyles.dotBlue} />
            <Text style={HomePageStyles.text}>
              وجهة الوصول : حي النخيل، شارع التخصصي، الرياض
            </Text>
          </View>

          <View style={HomePageStyles.dateRow}>
            <View style={HomePageStyles.box}>
              <Ionicons name="calendar-outline" size={16} />
              <Text>15 أكتوبر 2023</Text>
            </View>
            <View style={HomePageStyles.box}>
              <Ionicons name="time-outline" size={16} />
              <Text>09:00 صباحا</Text>
            </View>
          </View>
        </View>

        <View style={HomePageStyles.card}>
          <View style={HomePageStyles.itemsHeader}>
            <Text style={HomePageStyles.cardTitle}>📦 قائمة المنقولات</Text>
            <Text style={HomePageStyles.edit}>تعديل</Text>
          </View>
          <View>
            <MaterialCommunityIcons name="sofa" size={24} color="black" />
            <Text>سرير مزدوج كبير</Text>
            <Text>غرفة النوم الرئيسية</Text>
            <Text>x1</Text>
          </View>
          <View>
            <MaterialCommunityIcons
              name="sofa-single"
              size={24}
              color="black"
            />
            <Text>طقم كنبة(3 قطع)</Text>
            <Text>غرفة المعيشة</Text>
            <Text>x2</Text>
          </View>
          <View>
            <FontAwesome5 name="box" size={24} color="black" />
            <Text>صناديق كرتونية</Text>
            <Text>اغراض متنوعة</Text>
            <Text>x12</Text>
          </View>
        </View>
      </ScrollView>

      <View style={HomePageStyles.bottomBar}>
        <View>
          <Text style={HomePageStyles.priceLabel}>السعر الإجمالي</Text>
          <Text style={HomePageStyles.price}>850 ر.س</Text>
        </View>

        <TouchableOpacity style={HomePageStyles.button} onPress={onSubmit}>
          <Text style={HomePageStyles.buttonText}>تأكيد الطلب</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
