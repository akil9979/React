const conf={
    appwriteurl:String(import.meta.env.VITE_APPWRITE_URL),
    appwriteprojectid:String(import.meta.env.VITE_APPWRITE__PROJECT_ID),
    appwritedatabaseid:String(import.meta.env.VITE_APPWRITE__DATABASE_ID),
    appwritecollectionid:String(import.meta.env.VITE_APPWRITE__COLLECTION_ID),
    appwritebucketid:String(import.meta.env.VITE_APPWRITE__BUCKET_ID),
}
export default conf;