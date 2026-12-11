/* Elements lecture: Vectors (Pearson Edexcel 9MA0, Pure Year 2 · Ch 12). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-vectors3d",
 "viz": [
  "solid",
  {
   "kind": "cuboid"
  }
 ],
 "hook": "Vectors extend naturally into three dimensions with a third unit vector, k. Distances, magnitudes and directions all work the same way, with one more term each time.",
 "ideas": [
  "The distance between two points in space is the square root of the sum of the squared differences in x, y and z: Pythagoras, used in three dimensions.",
  "The magnitude of a i plus b j plus c k is the square root of a squared plus b squared plus c squared.",
  "The angle a vector makes with the x axis has cosine equal to its i component divided by its magnitude. The same works for the y and z axes with the other components.",
  "In geometric proofs, write everything in terms of non-parallel vectors and compare coefficients. In three dimensions, three vectors that do not lie in one plane can describe any point."
 ],
 "examples": [
  {
   "q": "Find the distance between $A(1, -2, 3)$ and $B(4, 2, 15)$.",
   "steps": [
    "\\overrightarrow{AB} = 3\\mathbf i + 4\\mathbf j + 12\\mathbf k",
    "|AB| = \\sqrt{9 + 16 + 144} = 13"
   ],
   "a": "13"
  },
  {
   "q": "Find the angle between $\\mathbf v = 2\\mathbf i - \\mathbf j + 2\\mathbf k$ and the positive $x$-axis.",
   "steps": [
    "|\\mathbf v| = \\sqrt{4 + 1 + 4} = 3",
    "\\cos\\theta_x = \\tfrac23",
    "\\theta_x = 48.2^\\circ"
   ],
   "a": "48.2^\\circ"
  },
  {
   "q": "$\\overrightarrow{OA} = \\mathbf a$ and $\\overrightarrow{OB} = \\mathbf b$. The point $P$ divides $AB$ in the ratio $1 : 2$. Find $\\overrightarrow{OP}$.",
   "steps": [
    "\\overrightarrow{AP} = \\tfrac13\\overrightarrow{AB} = \\tfrac13(\\mathbf b - \\mathbf a)",
    "\\overrightarrow{OP} = \\mathbf a + \\tfrac13(\\mathbf b - \\mathbf a) = \\tfrac23\\mathbf a + \\tfrac13\\mathbf b"
   ],
   "a": "\\tfrac23\\mathbf a + \\tfrac13\\mathbf b"
  }
 ]
});
