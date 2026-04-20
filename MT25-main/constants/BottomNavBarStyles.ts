import { StyleSheet } from "react-native";

const NavBarStyles = StyleSheet.create({
    nav: {
        height: 80,
        width: "100%",
        justifyContent: "space-around",
        alignItems: "center",
        flexDirection: "row",
        borderTopColor: "#E0E8FF",
        borderTopWidth: 1,
        backgroundColor:"#FFFFFF",
        shadowColor: "#0066CC",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    title:{
        fontSize: 15,
        color: "#0066CC",
    },
    icon:{
        marginTop: 5,
        color: "#0066CC",
    }
})
export default NavBarStyles;
