import { StyleSheet } from "react-native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { Colors } from "../app_color";

export const ProjectTaskSheet = StyleSheet.create({
  periodText: {
  fontSize: hp("1.4%"),
  color: Colors.black,
  marginTop: hp("0.5%"),
  textAlign: "center",
},

  modalCard: {
    backgroundColor: "#fff",
    borderTopLeftRadius: wp("5%"),
    borderTopRightRadius: wp("5%"),
    paddingVertical: hp("3%"),
    paddingHorizontal: wp("5%"),
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp("2%"),
  },
  modalTitle: {
    fontSize: hp("2.5%"),
    fontWeight: "bold",
    color: "#333",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  completeBanner: {
    backgroundColor: "#28a745",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: hp("1.5%"),
    gap: 10,
  },
  completeText: {
    color: "#fff",
    fontSize: hp("2%"),
    fontWeight: "bold",
  },
  inputDisabled: {
    backgroundColor: "#e0e0e0",
    color: "#999",
  },
  btnDisabled: {
    opacity: 0.5,
  },
  summaryCard: {    
    backgroundColor: "#fff",
    marginHorizontal: wp("3%"),
    marginVertical: hp("1%"),
    paddingVertical: hp("2%"),
    paddingHorizontal: wp("4%"),
    borderRadius: wp("4%"),
    elevation: 6,
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: {
    fontSize: hp("2%"),
    fontWeight: "bold",
    color: "#555",
    flex: 1,
  },
  summaryValue: {
    fontSize: hp("3%"),
    fontWeight: "bold",
    color: "#000",
    textAlign: "right",
  },
  recordRowCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: wp("2%"),
    marginBottom: hp("1%"),
    elevation: 3,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  recordColumn: {
    
    alignItems: "center",
  justifyContent: "flex-start",
  },
  titleColumn: {
  flex: 2, // Takes twice the space of other columns
  alignItems: "flex-start",
  
},
smallColumn: {
  flex: 1, // Start, Stop, Total
  alignItems: "center",
},
  recordLabel: {
    fontWeight: "bold",
    fontSize: hp("1.5%"),
    color: "#fff",
    backgroundColor: Colors.appBarBackground,
    paddingVertical: hp("0.5%"),
    width: "100%",
    textAlign: "center",
  },
  recordValue: {
    paddingLeft: wp("2%"),
    fontSize: hp("1.5%"),
    fontWeight: "500",
    color: "#000",
    textAlign: "center",
    paddingVertical: hp("0.3%"),
  },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: wp("4%"),
    marginVertical: hp("1%"),
    paddingVertical: hp("2%"),
    paddingHorizontal: wp("4%"),
    borderRadius: wp("4%"),
    elevation: 6,
  },
  input: {
    width: "100%",
    backgroundColor: "#f5f5f5",
    paddingVertical: hp("1.2%"),
    paddingHorizontal: wp("3%"),
    borderRadius: wp("2%"),
    fontSize: hp("2%"),
    marginBottom: hp("2%"),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  timerText: {
    fontSize: hp("3%"),
    fontWeight: "bold",
    color: "#000",
  },
  startBtn: {
    backgroundColor: "green",
    paddingVertical: hp("1%"),
    paddingHorizontal: wp("3%"),
    borderRadius: wp("2%"),
    marginRight: wp("1%"),
  },
  stopBtn: {
    backgroundColor: "red",
    paddingVertical: hp("1%"),
    paddingHorizontal: wp("3%"),
    borderRadius: wp("2%"),
    marginLeft: wp("1%"),
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: hp("1.7%"),
  },
});