import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getStorage } from "firebase-admin/storage";
import { firebaseServiceAccount } from "../../constants";

const SDK_APP_NAME = "SDK";

export default async function getBucket() {
	const sdkApp =
		getApps().find((app) => app.name === SDK_APP_NAME) ??
		initializeApp(
			{
				credential: cert(firebaseServiceAccount),
				storageBucket: "sistemaampere.appspot.com",
			},
			SDK_APP_NAME,
		);

	return getStorage(sdkApp).bucket();
}
