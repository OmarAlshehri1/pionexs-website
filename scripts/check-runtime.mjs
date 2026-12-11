const major = Number(process.versions.node.split('.')[0]);
if (major !== 24) {
  console.error('Use the project Node 24 LTS runtime. See README.md.');
  process.exit(1);
}
