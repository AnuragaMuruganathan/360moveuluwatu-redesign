# Builds public/fonts/lexend-outline.woff2: Lexend at weight 600 with overlapping contours
# merged, so CSS -webkit-text-stroke draws clean outlines (the variable font shows inner lines).
import sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
from fontTools import subset

src, out = sys.argv[1], sys.argv[2]
f = TTFont(src)
f = instantiateVariableFont(f, {"wght": 600})
removeOverlaps(f)
opts = subset.Options()
opts.flavor = "woff2"
opts.layout_features = ["kern"]
opts.name_IDs = []
sub = subset.Subsetter(opts)
sub.populate(text="ABCDEFGHIJKLMNOPQRSTUVWXYZ ")
sub.subset(f)
f.flavor = "woff2"
f.save(out)
print("ok", out)
