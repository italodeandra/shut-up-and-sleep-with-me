/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/ruffle/:path*.wasm",
        headers: [
          {
            key: "Content-Type",
            value: "application/wasm",
          },
        ],
      },
      {
        source: "/raw/schild.swf",
        headers: [
          {
            key: "Content-Type",
            value: "application/x-shockwave-flash",
          },
          {
            key: "Content-Disposition",
            value: 'inline; filename="schild.swf"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
