import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";


export const AwesomeProjectSheet =  StyleSheet.create({
  characterCount: { fontSize: hp("1.5%"), color: "#666", textAlign: "right", marginTop: hp("0.5%"), marginBottom: hp("0.5%"),},
  titleText: { fontSize: hp("2.2%"), fontWeight: "600", color: "#000", flex: 1, marginRight: wp("2%"),},
  inputLabel: {  fontSize: hp("1.5%"),  fontWeight: "600",  color: "#333",  marginBottom: hp("0.5%"),  marginTop: hp("1.5%"),},
  card: { backgroundColor: "#fff", marginHorizontal: wp("4%"), marginVertical: hp("1%"), padding: wp("4%"), borderRadius: wp("3%"), elevation: 3 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: hp("1%") },
  cardTitle: { fontSize: 18, fontWeight: "700", color: "black", flex: 1 },
  cardDesc: { fontSize: 14, color: "#555", flex: 1 },
  statusBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, marginHorizontal: wp("2%") },
  timeText: { fontSize: 14, fontWeight: "600", color: "#555" },
  modalContainer: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center" },
  modalBox: { backgroundColor: "#fff", width: wp("85%"), padding: wp("6%"), borderRadius: 12, elevation: 10 },
  modalTitle: { fontSize: 20, fontWeight: "700", marginBottom: 15 },
  modalInput: { borderWidth: 1, borderColor: "#aaa", borderRadius: 8, padding: 10, marginVertical: 8 },
  modalBtns: { flexDirection: "row", justifyContent: "space-between", marginTop: 15 },
  modalBtn: { width: "45%", paddingVertical: 10, borderRadius: 8, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "700" },
  errorText: { color: "red", fontSize: hp("1.6%"), marginTop: hp("0.5%"), marginLeft: wp("1%"),}
});


