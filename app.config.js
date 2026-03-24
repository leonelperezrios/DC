import 'dotenv/config';

export default {
	expo: {
		name: 'dc-potentials',
		slug: 'dc-potentials',
		version: '1.0.0',
		orientation: 'portrait',
		icon: './assets/icon.png',
		backgroundColor: '#FFFFFF',
		splash: {
			image: './assets/splashScreen.png',
			resizeMode: 'contain',
			backgroundColor: '#FFFFFF',
		},
		updates: {
			fallbackToCacheTimeout: 0,
		},
		assetBundlePatterns: ['**/*'],
		ios: {
			bundleIdentifier: 'com.expo.dc-potentials',
			supportsTablet: true,
		},
		android: {
			adaptiveIcon: {
				foregroundImage: './assets/adaptive-icon.png',
			},
			permissions: ['CAMERA', 'CAMERA_ROLL', 'RECORD_AUDIO', 'android.permission.RECORD_AUDIO'],
			package: 'com.dcpotential',
		},
		web: {
			favicon: './assets/favicon.png',
		},
		plugins: [
			[
				'expo-build-properties',
				{
					android: {
						enableProguardInReleaseBuilds: false,
					},
				},
			],
			[
				"expo-image-picker",
				{
				  "cameraPermission": "The app accesses your camera to let you take a picture.",
				  "photosPermission": "The app accesses your photos to let you share them with your friends."
				}
			]
		],
		extra: {
			apiKey: process.env.API_KEY,
			authDomain: process.env.AUTH_DOMAIN,
			projectId: process.env.PROJECT_ID,
			storageBucket: process.env.STORAGE_BUCKET,
			messagingSenderId: process.env.MESSAGING_SENDER_ID,
			appId: process.env.APP_ID,
			eas: {
				projectId: 'd60f5406-9751-4731-b213-ad5987146b55',
			},
		},
	},
};
