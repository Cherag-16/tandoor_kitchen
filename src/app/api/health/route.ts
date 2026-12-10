import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const hasClientConfig = Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  );

  const hasAdminEnv = Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY
  );

  const hasResendKey = Boolean(process.env.RESEND_API_KEY);

  let firebaseModuleLoaded = false;
  let firebaseInitialized = false;
  let diagnosticError: string | undefined;

  try {
    const adminMod = await import("@/lib/firebase/admin");
    firebaseModuleLoaded = true;
    if (adminMod.isFirebaseAdminConfigured()) {
      adminMod.getFirebaseAdminApp();
      firebaseInitialized = true;
    }
  } catch (err) {
    const raw = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    diagnosticError = raw.replace(/-----BEGIN[\s\S]*/g, "[REDACTED_KEY]").slice(0, 160);
  }

  return NextResponse.json(
    {
      ok: firebaseModuleLoaded && (!hasAdminEnv || firebaseInitialized),
      nodeVersion: process.version,
      config: {
        siteUrlSet: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
        firebaseClientConfigured: hasClientConfig,
        firebaseAdminEnvSet: hasAdminEnv,
        resendConfigured: hasResendKey,
      },
      runtime: {
        firebaseModuleLoaded,
        firebaseInitialized,
      },
      ...(diagnosticError ? { error: diagnosticError } : {}),
    },
    { status: firebaseModuleLoaded ? 200 : 500 }
  );
}
