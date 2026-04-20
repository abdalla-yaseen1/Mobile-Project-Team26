import { StyleSheet } from "react-native";

const HomePageStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },

  header: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    padding: 20,
  },
  title1: { fontSize: 18, fontWeight: "bold", color: "#0066CC" },

  title: { fontSize: 18, color: "#0066CC" },

  steps: {
    flexDirection: "row-reverse",
    justifyContent: "space-around",
    marginBottom: 10,
  },
  step: { alignItems: "center" },

  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#E8F0FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 5,
  },

  card: {
    backgroundColor: "#F8FBFF",
    margin: 10,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E8FF",
  },

  cardTitle: { fontWeight: "bold", marginBottom: 10, color: "#0066CC" },

  row: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 10,
  },

  text: { marginRight: 10 },

  dotGreen: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#0066CC",
  },

  dotBlue: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#0066CC",
  },

  dateRow: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginTop: 10,
  },

  box: {
    flexDirection: "row-reverse",
    gap: 5,
    backgroundColor: "#E8F0FF",
    padding: 10,
    borderRadius: 8,
  },

  itemsHeader: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  edit: { color: "#0066CC" },

  item: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginBottom: 15,
  },

  qty: {
    marginLeft: 10,
    fontWeight: "bold",
    color: "#0066CC",
  },

  itemTitle: { fontWeight: "bold", color: "#333333" },
  sub: { color: "#999999" },

  map: {
    height: 150,
    margin: 10,
    backgroundColor: "#E8F0FF",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  mapBtn: {
    backgroundColor: "#0066CC",
    padding: 10,
    borderRadius: 20,
  },

  bottomBar: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E0E8FF",
  },

  priceLabel: { color: "#999999" },
  price: { fontSize: 20, fontWeight: "bold", color: "#0066CC" },

  button: {
    backgroundColor: "#0066CC",
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },

  buttonText: { color: "#FFFFFF", fontWeight: "bold" },
});

export default HomePageStyles;
